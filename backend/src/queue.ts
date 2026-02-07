import IORedis from "ioredis";
import { Queue } from "bullmq";

// 🔥 THIS is the exact config BullMQ requires
export const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
});

export const emailQueue = new Queue("emailQueue", {
  connection,
});
