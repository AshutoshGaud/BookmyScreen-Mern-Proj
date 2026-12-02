import { config as conf } from "dotenv";
conf();

// console.log("ACCESS_TOKEN_SECRET =", process.env.ACCESS_TOKEN_SECRET);
// console.log("REFRESH_TOKEN_SECRET =", process.env.REFRESH_TOKEN_SECRET);

const _config = {
  port: process.env.PORT,
  databaseUrl: process.env.MONGO_CONNECTION_STRING,
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET as string,
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET as string,
  hashingSecret: process.env.HASH_SECRET as string,
  emailUsername: process.env.EMAIL_USERNAME as string,
  emailPassword: process.env.EMAIL_PASSWORD as string,
  redisHost: process.env.REDIS_HOST as string,
  redisPort: parseInt(process.env.REDIS_PORT || "6379"),
  razorpaykey : process.env.RAZORPAY_API_KEY as string,
  razorpaysecret : process.env.RAZORPAY_SECRET_KEY as string,
  databaseReplicaSet: process.env.MONGO_REPLICA_STRING as string,
};

export const config = Object.freeze(_config);