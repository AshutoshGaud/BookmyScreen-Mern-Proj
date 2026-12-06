"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOTPEmail = exports.verifyOTP = exports.hashOTP = exports.generateOTP = void 0;
const crypto_1 = __importDefault(require("crypto"));
const config_1 = require("../../config/config");
const resend_1 = require("resend");
// Resend email service
const resend = new resend_1.Resend(process.env.RESEND_API_KEY);
// Generate OTP
const generateOTP = () => {
    return crypto_1.default.randomInt(1000, 9999);
};
exports.generateOTP = generateOTP;
// Hash OTP
const hashOTP = (data) => {
    if (!config_1.config.hashingSecret) {
        throw new Error("Hashing secret is not defined");
    }
    return crypto_1.default
        .createHmac("sha256", config_1.config.hashingSecret)
        .update(data)
        .digest("hex");
};
exports.hashOTP = hashOTP;
// Verify OTP
const verifyOTP = (hashedOTP, data) => {
    const newHashedOTP = (0, exports.hashOTP)(data);
    return newHashedOTP === hashedOTP;
};
exports.verifyOTP = verifyOTP;
// Send OTP Email
const sendOTPEmail = async (email, otp) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY is missing");
    }
    const { data, error } = await resend.emails.send({
        from: "bookMyScreen <onboarding@resend.dev>",
        to: email,
        subject: "Your OTP for bookMyScreen",
        html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Welcome to bookMyScreen!</h2>
        <p>Use the OTP below to verify your account:</p>
        <h1 style="letter-spacing: 5px;">${otp}</h1>
        <p>This OTP will expire in 2 minutes.</p>
        <p>If you didn't request this OTP, please ignore this email.</p>
      </div>
    `,
    });
    if (error) {
        console.error("RESEND EMAIL ERROR:", error);
        throw new Error(error.message);
    }
    return data?.id;
};
exports.sendOTPEmail = sendOTPEmail;
