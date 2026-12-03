"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ioredis_1 = __importDefault(require("ioredis"));
const redis = new ioredis_1.default(process.env.REDIS_URL, {
    maxRetriesPerRequest: null,
    retryStrategy: (times) => {
        console.log(`[Redis] Connection retry #${times}`);
        return 5000;
    },
});
redis.on("error", (err) => {
    console.error("[Redis error]:", err.message);
});
redis.on("connect", () => {
    console.log("[Redis] Connected successfully.");
});
redis.on("close", () => {
    console.log("[Redis] Connection closed.");
});
exports.default = redis;
