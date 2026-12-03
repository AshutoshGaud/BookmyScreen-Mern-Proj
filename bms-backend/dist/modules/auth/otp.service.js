"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOTPEmail = exports.verifyOTP = exports.hashOTP = exports.generateOTP = void 0;
const crypto_1 = __importDefault(require("crypto"));
const config_1 = require("../../config/config");
const nodemailer_1 = __importDefault(require("nodemailer"));
const mailgen_1 = __importDefault(require("mailgen"));
// generate otp
const generateOTP = () => {
    return crypto_1.default.randomInt(1000, 9999);
};
exports.generateOTP = generateOTP;
// hash otp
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
// verify otp
const verifyOTP = (hashedOTP, data) => {
    const newHashedOTP = (0, exports.hashOTP)(data);
    return newHashedOTP === hashedOTP;
};
exports.verifyOTP = verifyOTP;
// transporter
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
    },
});
// send otp email
const sendOTPEmail = async (email, otp) => {
    const mailGenerator = new mailgen_1.default({
        theme: "default",
        product: {
            name: "bookMyScreen",
            link: "https://github.com/AshutoshGaud",
            logo: "https://res.cloudinary.com/amritrajmaurya/image/upload/v1751475322/zu4fnmh2jljzbtey77ah.png",
        },
    });
    const emailBody = {
        body: {
            name: email,
            intro: "Welcome to bookMyScreen! We're excited to have you onboard.",
            action: {
                instructions: "Use the OTP below to verify your account:",
                button: {
                    color: "#323232",
                    text: `${otp}`,
                    link: "#",
                },
            },
            outro: "This OTP will expire in 2 minutes. If you didn’t request it, please ignore this email.",
        },
    };
    const emailHtml = mailGenerator.generate(emailBody);
    const message = {
        from: process.env.EMAIL_USERNAME,
        to: email,
        subject: "Your OTP for bookMyScreen",
        html: emailHtml,
    };
    const info = await transporter.sendMail(message);
    return info.messageId;
};
exports.sendOTPEmail = sendOTPEmail;
