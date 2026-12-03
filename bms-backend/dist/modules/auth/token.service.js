"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRefreshToken = exports.deleteRefreshToken = exports.findRefreshToken = exports.verifyRefreshToken = exports.verifyAccessToken = exports.storeRefreshToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const refresh_model_1 = require("./refresh.model");
const config_1 = require("../../config/config");
// generate tokens
const generateToken = (payload) => {
    const ACCESS_SECRET = config_1.config.accessTokenSecret;
    const REFRESH_SECRET = config_1.config.refreshTokenSecret;
    if (!ACCESS_SECRET || !REFRESH_SECRET) {
        console.log("ACCESS_SECRET =", ACCESS_SECRET);
        console.log("REFRESH_SECRET =", REFRESH_SECRET);
        throw new Error("JWT secrets are not defined");
    }
    const accessToken = jsonwebtoken_1.default.sign(payload, ACCESS_SECRET, {
        expiresIn: "1h",
    });
    const refreshToken = jsonwebtoken_1.default.sign(payload, REFRESH_SECRET, {
        expiresIn: "7d",
    });
    return { accessToken, refreshToken };
};
exports.generateToken = generateToken;
const storeRefreshToken = async (userId, refreshToken) => {
    await refresh_model_1.RefreshTokenModel.create({
        userId,
        token: refreshToken,
    });
};
exports.storeRefreshToken = storeRefreshToken;
const verifyAccessToken = (token) => {
    return jsonwebtoken_1.default.verify(token, config_1.config.accessTokenSecret);
};
exports.verifyAccessToken = verifyAccessToken;
const verifyRefreshToken = (token) => {
    return jsonwebtoken_1.default.verify(token, config_1.config.refreshTokenSecret);
};
exports.verifyRefreshToken = verifyRefreshToken;
const findRefreshToken = async (userId, token) => {
    return await refresh_model_1.RefreshTokenModel.findOne({
        userId,
        token,
    });
};
exports.findRefreshToken = findRefreshToken;
const deleteRefreshToken = async (token) => {
    return await refresh_model_1.RefreshTokenModel.findOneAndDelete({
        token,
    });
};
exports.deleteRefreshToken = deleteRefreshToken;
const updateRefreshToken = async (userId, newToken) => {
    await refresh_model_1.RefreshTokenModel.updateOne({ userId }, { token: newToken }, { upsert: true });
};
exports.updateRefreshToken = updateRefreshToken;
