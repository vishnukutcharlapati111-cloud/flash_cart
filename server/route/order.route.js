import { Router } from "express";
import auth from "../middleware/auth.js";
import {
  cashOnDeliveryOrderController,
  getOrderDetailsController,
  paymentController,
  simulateOnlinePaymentController,
} from "../controllers/order.controller.js";

const orderRouter = Router();

orderRouter.post("/cash-on-delivery", auth, cashOnDeliveryOrderController);
orderRouter.post("/checkout", auth, paymentController);
orderRouter.post("/simulate-payment", auth, simulateOnlinePaymentController);
orderRouter.get("/order-list", auth, getOrderDetailsController);

export default orderRouter;
