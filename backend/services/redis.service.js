// backend/services/redis.service.js
import { createClient } from "redis";

const redisClient = createClient({
  username: "default",
  password: "SCWy1muUp9y9IhRqODewoRibvnGcxDbj",
  socket: {
    host: "redis-14781.c13.us-east-1-3.ec2.redns.redis-cloud.com",
    port: 14781,
  },
});

redisClient.on("error", (err) => console.log("Redis Client Error:", err));

await redisClient.connect();

console.log("✅ Connected to Redis successfully!");

export default redisClient;
