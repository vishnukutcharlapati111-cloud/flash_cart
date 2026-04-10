import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useGlobalContext } from "../provider/GlobalProvider";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";
import AddAddress from "../components/AddAddress";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import PaymentModal from "../components/PaymentModal";
import PriceWithDiscount from "../utils/PriceWithDiscount";

const CheckoutPage = () => {
  const { totalPrice, totalQty, notDiscountTotalPrice, fetchCartItem, fetchAddress } = useGlobalContext();
  const cartItem = useSelector((state) => state.cartItem.cart);
  const addressList = useSelector((state) => state.addresses.addressList);
  const [openAddress, setOpenAddress] = useState(false);
  const [selectAddress, setSelectAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(() => localStorage.getItem("lastPaymentMethod") || "UPI");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const navigate = useNavigate();

  // Fetch cart and addresses on mount to handle refresh
  useEffect(() => {
    fetchAddress();
    fetchCartItem();
  }, []);

  // Set default selection to the last address in the list
  useEffect(() => {
    if (addressList.length > 0 && selectAddress === null) {
      setSelectAddress(addressList.length - 1);
    }
  }, [addressList]);

  // When a new address is added (addressList length increases), select the last one
  useEffect(() => {
    if (addressList.length > 0) {
      setSelectAddress(addressList.length - 1);
    }
  }, [addressList.length]);

  // Persist payment method
  useEffect(() => {
    localStorage.setItem("lastPaymentMethod", paymentMethod);
  }, [paymentMethod]);

  const handleCashOnDelivery = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.CashOnDeliveryOrder,
        data: {
          list_items: cartItem,
          totalAmt: totalPrice,
          addressId: addressList[selectAddress]?._id,
          subTotalAmt: notDiscountTotalPrice,
        },
      });
      const { data: responseData } = response;
      if (responseData.success) {
        toast.success(responseData.message);
        fetchCartItem();
        navigate("/success", { replace: true });
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  const handleOnlinePayment = async () => {
    try {
      const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;

      if (!stripePublicKey || stripePublicKey === "pk_test_dummy") {
        setShowPaymentModal(true);
        return;
      }

      toast.loading("Redirecting to payment...");
      const stripePromise = await loadStripe(stripePublicKey);
      const response = await Axios({
        ...SummaryApi.payment_url,
        data: {
          list_items: cartItem,
          totalAmt: totalPrice,
          addressId: addressList[selectAddress]?._id,
          subTotalAmt: notDiscountTotalPrice,
        },
      });
      const { data: responseData } = response;
      stripePromise.redirectToCheckout({ sessionId: responseData.id });
    } catch (error) {
      AxiosToastError(error);
    }
  };

  const handleSubmitOrder = () => {
    if (paymentMethod === "COD") {
      handleCashOnDelivery();
    } else {
      handleOnlinePayment();
    }
  };

  const handleSimulatedPaymentSuccess = async () => {
    try {
      setShowPaymentModal(false);
      toast.loading(`Finalizing ${paymentMethod} order...`);
      const response = await Axios({
        ...SummaryApi.payment_simulate,
        data: {
          list_items: cartItem,
          totalAmt: totalPrice,
          addressId: addressList[selectAddress]?._id,
          subTotalAmt: notDiscountTotalPrice,
          payment_method: paymentMethod,
        },
      });
      const { data: responseData } = response;
      if (responseData.success) {
        toast.dismiss();
        toast.success(`${paymentMethod} Payment Successful!`);
        fetchCartItem();
        navigate("/success", { replace: true });
      }
    } catch (error) {
      setShowPaymentModal(false);
      AxiosToastError(error);
    }
  };

  return (
    <section className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-6 grid lg:grid-cols-[1fr_380px] gap-6">
        {/* Address & Payment Selection */}
        <div className="flex flex-col gap-8">
          {/* Address Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-gray-800">1. Select Delivery Address</h2>
            <div className="grid gap-3">
              {addressList.length > 0 ? (
                addressList.map((addr, index) => (
                  <label
                    key={addr._id + "address"}
                    className={`bg-white rounded-xl p-4 border-2 cursor-pointer transition-all ${
                      selectAddress === index ? "border-red-500 shadow-md" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="address"
                        checked={selectAddress === index}
                        onChange={() => setSelectAddress(index)}
                        className="mt-1 accent-red-500"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{addr.address_line}</p>
                        <p className="text-xs text-gray-400">
                          {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                        <p className="text-xs text-gray-400">
                          {addr.country} | {addr.mobile}
                        </p>
                      </div>
                    </div>
                  </label>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">No addresses saved yet.</p>
              )}
              <button
                onClick={() => setOpenAddress(true)}
                className="bg-white rounded-xl p-4 border-2 border-dashed border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400 transition-all text-sm font-medium flex items-center justify-center gap-2"
              >
                <span className="text-xl">+</span> Add New Address
              </button>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-gray-800">2. Select Payment Method</h2>
            <div className="grid gap-3">
              {[
                { id: "UPI", label: "UPI (Google Pay, PhonePe, Paytm)", icon: "📱" },
                { id: "CARD", label: "Credit / Debit Card", icon: "💳" },
                { id: "COD", label: "Cash on Delivery", icon: "💵" },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`bg-white rounded-xl p-4 border-2 cursor-pointer transition-all ${
                    paymentMethod === method.id ? "border-red-500 shadow-md" : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="accent-red-500"
                    />
                    <span className="text-xl">{method.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{method.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-lg text-gray-800 mb-4">Order Summary</h3>

            {/* Estimated Delivery Section */}
            <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-100 flex items-center gap-3">
              <div className="text-2xl">⚡</div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-green-600">Arriving in 15-20 mins</p>
                <p className="text-sm font-bold text-gray-800">by {new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>

            {/* Product List Section */}
            <div className="max-h-[300px] overflow-y-auto mb-6 pr-2 custom-scrollbar">
              <div className="flex flex-col gap-4">
                {cartItem.map((item, index) => (
                  <div key={item?._id + "summary" + index} className="flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-lg bg-gray-50 border flex-shrink-0 overflow-hidden">
                      <img
                        src={item?.productId?.image[0]}
                        alt={item?.productId?.name}
                        className="w-full h-full object-scale-down p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate leading-tight">
                        {item?.productId?.name}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {item.quantity} x {DisplayPriceInRupees(PriceWithDiscount(item?.productId?.price, item?.productId?.discount))}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-gray-700">
                      {DisplayPriceInRupees(PriceWithDiscount(item?.productId?.price, item?.productId?.discount) * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-gray-500">
                <span>Items ({totalQty})</span>
                <span>{DisplayPriceInRupees(notDiscountTotalPrice)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{DisplayPriceInRupees(notDiscountTotalPrice - totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery</span>
                <span className="text-green-600">FREE</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-gray-800 text-base">
                <span>Total</span>
                <span>{DisplayPriceInRupees(totalPrice)}</span>
              </div>
            </div>
            <div className="grid gap-2">
              <button
                onClick={handleSubmitOrder}
                disabled={selectAddress === null || cartItem.length === 0 || totalPrice === 0}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
              >
                {totalPrice === 0 ? "Cart is empty" : paymentMethod === "COD" ? "Place Order" : `Pay with ${paymentMethod}`}
              </button>
            </div>
            {!import.meta.env.VITE_STRIPE_PUBLIC_KEY || import.meta.env.VITE_STRIPE_PUBLIC_KEY === "pk_test_dummy" ? (
              <p className="mt-3 text-[10px] text-gray-400 text-center italic">
                {paymentMethod !== "COD" ? "* Simulated Payment Mode" : ""}
              </p>
            ) : null}
          </div>
        </div>
      </div>
      {openAddress && <AddAddress close={() => { setOpenAddress(false); fetchAddress(); }} />}
      {showPaymentModal && (
        <PaymentModal
          method={paymentMethod}
          amount={totalPrice}
          close={() => setShowPaymentModal(false)}
          onSuccess={handleSimulatedPaymentSuccess}
        />
      )}
    </section>
  );
};

export default CheckoutPage;
