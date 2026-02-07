import { Worker } from "bullmq";
import { connection } from "./queue";

new Worker(
  "emailQueue",
  async (job) => {
    console.log("Processing job:", job.data);
  },
  { connection }
);
