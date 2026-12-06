"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.verifyOTP = exports.sendOtp = void 0;
const OtpService = __importStar(require("./otp.service"));
const UserService = __importStar(require("../user/user.service"));
const TokenService = __importStar(require("./token.service"));
const http_errors_1 = __importDefault(require("http-errors"));
const utils_1 = require("../../utils");
// SEND OTP
const sendOtp = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (!email) {
            return next(new http_errors_1.default.BadRequest("Email is required"));
        }
        if (!(0, utils_1.isValidEmail)(email)) {
            return next(new http_errors_1.default.BadRequest("Invalid email format"));
        }
        const otp = OtpService.generateOTP();
        const ttl = 1000 * 60 * 2;
        const expires = Date.now() + ttl;
        const data = `${email}.${otp}.${expires}`;
        const hashedOTP = OtpService.hashOTP(data);
        await OtpService.sendOTPEmail(email, otp);
        res.status(200).json({
            hash: `${hashedOTP}.${expires}`,
            email,
            msg: "OTP sent successfully!",
        });
    }
    catch (error) {
        console.log("SEND OTP ERROR:", error);
        next(error);
    }
};
exports.sendOtp = sendOtp;
// VERIFY OTP
const verifyOTP = async (req, res, next) => {
    try {
        console.log("VERIFY OTP REQ BODY:", req.body);
        const { email, otp, hash } = req.body;
        if (!email || !otp || !hash) {
            return next(new http_errors_1.default.BadRequest("All fields are required"));
        }
        const lastDotIndex = hash.lastIndexOf(".");
        const hashedOTP = hash.slice(0, lastDotIndex);
        const expires = hash.slice(lastDotIndex + 1);
        if (Date.now() > Number(expires)) {
            return next(new http_errors_1.default.Gone("OTP expired"));
        }
        const data = `${email}.${otp}.${expires}`;
        const isValid = OtpService.verifyOTP(hashedOTP, data);
        console.log("IS VALID:", isValid);
        if (!isValid) {
            return next(new http_errors_1.default.Unauthorized("Invalid OTP"));
        }
        // FIND USER
        let user = await UserService.getUserByEmail(email);
        // CREATE USER IF NOT EXISTS
        if (!user) {
            user = await UserService.createUser({
                email,
                name: "New User",
            });
        }
        if (!user || !user._id) {
            return next(new http_errors_1.default.InternalServerError("User creation failed"));
        }
        // GENERATE TOKENS
        const { accessToken, refreshToken } = TokenService.generateToken({
            _id: user._id.toString(),
            email: user.email,
        });
        // STORE REFRESH TOKEN
        console.log("SETTING COOKIES...");
        await TokenService.storeRefreshToken(user._id.toString(), refreshToken);
        // SET COOKIES
        // SET COOKIES
        // SET COOKIES
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
            maxAge: 1000 * 60 * 60,
        });
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
            maxAge: 1000 * 60 * 60 * 24 * 7,
        });
        // console.log("ACCESS TOKEN =", accessToken);
        // console.log("REFRESH TOKEN =", refreshToken);
        console.log("OTP VERIFIED SUCCESSFULLY");
        res.status(200).json({
            auth: true,
            user,
        });
    }
    catch (error) {
        console.log("VERIFY OTP ERROR:", error);
        next(error);
    }
};
exports.verifyOTP = verifyOTP;
// LOGOUT
const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.cookies;
        if (refreshToken) {
            await TokenService.deleteRefreshToken(refreshToken);
        }
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.status(200).json({
            msg: "Logged out successfully",
        });
    }
    catch (error) {
        console.log("LOGOUT ERROR:", error);
        next(error);
    }
};
exports.logout = logout;
