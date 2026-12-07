import Razorpay from "razorpay";
import crypto from "crypto";

import { config } from "../../config/config";
import { IPaymentData, IVerifyPayment } from "./payment.interface";

export const createOrder = async (data: IPaymentData) => {
  try {

    // console.log("KEY =", config.razorpaykey);
    // console.log("SECRET =", config.razorpaysecret);

    const instance = new Razorpay({
      key_id: config.razorpaykey,
      key_secret: config.razorpaysecret,
    });

    const order = await instance.orders.create({
      amount: data.amount * 100,
      currency: "INR",
      receipt: `bms-ticket-${Date.now()}`,
    });

    return order;

  } catch (err) {
    console.log("CREATE ORDER ERROR =", err);
    throw err;
  }
};

export const verifyPayment = async (
  data: IVerifyPayment
) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = data;

  const expectedSignature = crypto
    .createHmac("sha256", config.razorpaysecret)
    .update(
      razorpay_order_id +
      "|" +
      razorpay_payment_id
    )
    .digest("hex");

  return expectedSignature === razorpay_signature;
};