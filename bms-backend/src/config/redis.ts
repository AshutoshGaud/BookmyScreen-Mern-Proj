import { config } from "../config/config";
import Redis from "ioredis";

const redis = new Redis({
  host: config.redisHost,
  port: config.redisPort,

  // Redis down ho to Node.js app crash nahi hogi
  maxRetriesPerRequest: null,

  // Redis connection fail hone par har 5 sec mein retry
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

export default redis;