import OrderModel from "../models/order.model.js";
import CartProductModel from "../models/cartproduct.model.js";
import UserModel from "../models/user.model.js";
import mongoose from "mongoose";
import stripe from "../config/stripe.js";

// Helper to map cart items to Stripe line items
const getLineItems = (cartItems) => {
  return cartItems.map((item) => {
    return {
      price_data: {
        currency: "inr",
        product_data: {
          name: item.productId.name,
          images: item.productId.image,
          metadata: {
            productId: item.productId._id.toString(),
          },
        },
        unit_amount: Math.round(
          (item.productId.price -
            (item.productId.price * (item.productId.discount || 0)) / 100) *
            100
        ),
      },
      adjustable_quantity: {
        enabled: true,
        minimum: 1,
      },
      quantity: item.quantity,
    };
  });
};

// Helper to create order in DB and clear cart
async function processOrderFulfillment({
  userId,
  addressId,
  lineItems,
  paymentId,
  paymentStatus,
  paymentMethod,
}) {
  const payload = lineItems.map((item) => {
    // Note: When retrieving from Stripe, images might be in session.line_items...
    // But we'll try to get them from metadata or just use what we have.
    return {
      userId: userId,
      orderId: `ORD-${new mongoose.Types.ObjectId()}`,
      productId: item.metadata?.productId || item.price.product.metadata.productId,
      product_details: {
        name: item.description,
        image: item.price.product.images,
      },
      paymentId: paymentId,
      payment_status: paymentStatus,
      payment_method: paymentMethod,
      delivery_address: addressId,
      subTotalAmt: (item.amount_total / 100) / item.quantity, // single item price
      totalAmt: item.amount_total / 100,
      order_status: "Confirmed",
      estimated_delivery: new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  });

  const generatedOrder = await OrderModel.insertMany(payload);

  // Remove items from cart after order
  await CartProductModel.deleteMany({ userId: userId });
  await UserModel.updateOne({ _id: userId }, { shopping_cart: [] });

  return generatedOrder;
}

// Cash on delivery order
export async function cashOnDeliveryOrderController(request, response) {
  try {
    const userId = request.userId;
    const { list_items, totalAmt, addressId, subTotalAmt } = request.body;

    if (!list_items || list_items.length === 0 || totalAmt <= 0) {
      return response.status(400).json({
        message: "Your cart is empty. Please add items before placing an order.",
        error: true,
        success: false,
      });
    }

    const payload = list_items.map((el) => ({
      userId: userId,
      orderId: `ORD-${new mongoose.Types.ObjectId()}`,
      productId: el.productId._id,
      product_details: {
        name: el.productId.name,
        image: el.productId.image,
      },
      paymentId: "",
      payment_status: "CASH ON DELIVERY",
      payment_method: "CASH ON DELIVERY",
      delivery_address: addressId,
      subTotalAmt: subTotalAmt,
      totalAmt: totalAmt,
      order_status: "Confirmed",
      estimated_delivery: new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));

    const generatedOrder = await OrderModel.insertMany(payload);

    // Remove items from cart after order
    await CartProductModel.deleteMany({ userId: userId });
    await UserModel.updateOne({ _id: userId }, { shopping_cart: [] });

    return response.json({
      message: "Order placed successfully",
      error: false,
      success: true,
      data: generatedOrder,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Stripe payment checkout
export async function paymentController(request, response) {
  try {
    const userId = request.userId;
    const { list_items, totalAmt, addressId, subTotalAmt } = request.body;

    const user = await UserModel.findById(userId);

    const line_items = getLineItems(list_items);

    const params = {
      submit_type: "pay",
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: user.email,
      metadata: {
        userId: userId,
        addressId: addressId,
      },
      line_items: line_items,
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    };

    const session = await stripe.checkout.sessions.create(params);

    return response.status(200).json(session);
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Stripe Webhook handler
export async function webhookStripe(request, response) {
  const sig = request.headers["stripe-signature"];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(request.body, sig, endpointSecret);
  } catch (err) {
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    // Retrieve the line items with product details expanded
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
      expand: ["data.price.product"],
    });

    const userId = session.metadata.userId;
    const addressId = session.metadata.addressId;

    try {
      await processOrderFulfillment({
        userId,
        addressId,
        lineItems: lineItems.data,
        paymentId: session.payment_intent,
        paymentStatus: "PAID",
        paymentMethod: "ONLINE", // General tag for Stripe
      });
    } catch (err) {
      console.error("Error fulfilling order:", err);
      return response.status(500).json({ error: "Fulfillment failed" });
    }
  }

  response.json({ received: true });
}

// Simulated Online Payment (For development without real Stripe keys)
export async function simulateOnlinePaymentController(request, response) {
  try {
    const userId = request.userId;
    const { list_items, totalAmt, addressId, payment_method } = request.body;

    if (!list_items || list_items.length === 0 || totalAmt <= 0) {
      return response.status(400).json({
        message: "Your cart is empty. Please add items before placing an order.",
        error: true,
        success: false,
      });
    }

    // Convert cart items to the format expected by processOrderFulfillment
    const lineItems = list_items.map((item) => ({
      description: item.productId.name,
      amount_total: Math.round(
        (item.productId.price - (item.productId.price * (item.productId.discount || 0)) / 100) * 100
      ) * item.quantity,
      quantity: item.quantity,
      price: {
        product: {
          images: item.productId.image,
          metadata: {
            productId: item.productId._id.toString(),
          },
        },
      },
    }));

    const generatedOrder = await processOrderFulfillment({
      userId,
      addressId,
      lineItems,
      paymentId: "SIMULATED_" + new mongoose.Types.ObjectId(),
      paymentStatus: "PAID",
      paymentMethod: payment_method || "ONLINE",
      order_status: "Confirmed",
      estimated_delivery: new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    return response.json({
      message: "Simulated online payment successful",
      error: false,
      success: true,
      data: generatedOrder,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Get order details
export async function getOrderDetailsController(request, response) {
  try {
    const userId = request.userId;

    const orderlist = await OrderModel.find({ userId: userId })
      .sort({ createdAt: -1 })
      .populate("delivery_address");

    return response.json({
      message: "Order list",
      data: orderlist,
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}
