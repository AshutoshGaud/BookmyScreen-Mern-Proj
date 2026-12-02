
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL as string, {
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

export default redis;
