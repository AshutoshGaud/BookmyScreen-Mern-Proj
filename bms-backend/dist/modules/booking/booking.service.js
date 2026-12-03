"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBookings = exports.createBooking = void 0;
const razorpay_1 = __importDefault(require("razorpay"));
const config_1 = require("../../config/config");
const utils_1 = require("../../utils");
const booking_model_1 = __importDefault(require("./booking.model"));
const show_service_1 = require("../../show/show.service");
const createBooking = async (bookingData, userId) => {
    const { showId, seats, paymentId, bookingFee, } = bookingData;
    if (!showId ||
        !paymentId ||
        !bookingFee ||
        !seats ||
        seats.length === 0) {
        throw new Error("Missing booking details");
    }
    const bookingRef = (0, utils_1.generateUniqueId)();
    try {
        const razorpay = new razorpay_1.default({
            key_id: config_1.config.razorpaykey,
            key_secret: config_1.config.razorpaysecret,
        });
        // Verify Razorpay payment
        const payment = await razorpay.payments.fetch(paymentId);
        if (!payment) {
            throw new Error("Payment not found");
        }
        if (payment.status !== "captured") {
            throw new Error("Payment not captured");
        }
        // Create Booking
        const booking = await booking_model_1.default.create({
            bookingRef,
            userId,
            showId,
            seats,
            paymentId,
            paymentMethod: payment.method,
            bookingFee,
            status: "CONFIRMED",
        });
        // Update seats status
        for (const seat of seats) {
            const row = seat.charAt(0);
            const number = parseInt(seat.substring(1));
            await (0, show_service_1.updateSeatStatus)(showId, row, number, "BOOKED");
        }
        return booking;
    }
    catch (err) {
        console.log("CREATE BOOKING ERROR:", err);
        throw err;
    }
};
exports.createBooking = createBooking;
const getAllBookings = async (userId) => {
    return await booking_model_1.default.find({
        userId,
    })
        .populate({
        path: "showId",
        populate: [
            {
                path: "movie",
            },
            {
                path: "theater",
            },
        ],
    })
        .sort({
        createdAt: -1,
    });
};
exports.getAllBookings = getAllBookings;
