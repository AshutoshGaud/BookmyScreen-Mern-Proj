"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyPayment = exports.createOrder = void 0;
const razorpay_1 = __importDefault(require("razorpay"));
const crypto_1 = __importDefault(require("crypto"));
const config_1 = require("../../config/config");
const createOrder = async (data) => {
    try {
        console.log("KEY =", config_1.config.razorpaykey);
        console.log("SECRET =", config_1.config.razorpaysecret);
        const instance = new razorpay_1.default({
            key_id: config_1.config.razorpaykey,
            key_secret: config_1.config.razorpaysecret,
        });
        const order = await instance.orders.create({
            amount: data.amount * 100,
            currency: "INR",
            receipt: `bms-ticket-${Date.now()}`,
        });
        return order;
    }
    catch (err) {
        console.log("CREATE ORDER ERROR =", err);
        throw err;
    }
};
exports.createOrder = createOrder;
const verifyPayment = async (data) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, } = data;
    const expectedSignature = crypto_1.default
        .createHmac("sha256", config_1.config.razorpaysecret)
        .update(razorpay_order_id +
        "|" +
        razorpay_payment_id)
        .digest("hex");
    return expectedSignature === razorpay_signature;
};
exports.verifyPayment = verifyPayment;
