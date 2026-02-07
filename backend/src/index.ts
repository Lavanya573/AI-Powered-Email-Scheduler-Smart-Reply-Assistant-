import "dotenv/config";
const express = require("express");
const { emailQueue } = require("./queue");
const prisma = require("./prisma");
const { v4: uuid } = require("uuid");

console.log("PRISMA OBJECT =>", prisma);


const app = express();
app.use(express.json());

app.post("/schedule", async (req, res) => {
  const { emails, subject, body, startTime, senderId } = req.body;

  for (const recipient of emails) {
    const email = await prisma.email.create({
      data: {
        id: uuid(),
        recipient,
        subject,
        body,
        status: "scheduled",
        scheduledAt: new Date(startTime),
        senderId,
      },
    });

    await emailQueue.add(
      "sendEmail",
      { emailId: email.id },
      {
        delay: new Date(startTime).getTime() - Date.now(),
      }
    );
  }

  res.send("Scheduled");
});

app.listen(5000, () => {
  console.log("API running on 5000");
});
