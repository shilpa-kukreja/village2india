// import Redis from "ioredis";

// const redis = new Redis({
//   host: process.env.REDIS_HOST || "redis",
//   port: process.env.REDIS_PORT || 6379,
// });

// redis.on("connect", () => console.log("✅ Redis connected successfully"));
// redis.on("error", (err) => console.error("❌ Redis Error:", err));

// export default redis;



import { createClient } from "redis";

const client = createClient({
  url: `redis://${process.env.REDIS_HOST || "localhost"}:${process.env.REDIS_PORT || 6379}`,
});

// Redis Error Handling
client.on("error", (err) => console.error("❌ Redis Error:", err));
client.on("connect", () => console.log("✅ Redis Connected Successfully"));

await client.connect();

export default client;
