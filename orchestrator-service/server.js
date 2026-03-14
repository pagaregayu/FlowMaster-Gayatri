const express = require("express");
const { Kafka } = require("kafkajs");

const app = express();
app.use(express.json());

const kafka = new Kafka({
  clientId: "orchestrator",
  brokers: ["localhost:9092"]
});

const producer = kafka.producer();

async function start() {
  console.log("Starting orchestrator...");

  // 1️⃣ Connect producer
  await producer.connect();
  console.log("Connected to Kafka");

  // 2️⃣ Auto-create topic
  const admin = kafka.admin();
  await admin.connect();
  await admin.createTopics({
    topics: [{ topic: "user-created", numPartitions: 1, replicationFactor: 1 }]
  });
  console.log("Kafka topic 'user-created' is ready");
  await admin.disconnect();

  // 3️⃣ API route
  app.post("/register", async (req, res) => {
    const user = req.body;

    await producer.send({
      topic: "user-created",
      messages: [
        { value: JSON.stringify(user) }
      ]
    });

    res.send("User registration started");
  });

  // 4️⃣ Start server
  app.listen(3000, () => {
    console.log("Orchestrator running on port 3000");
  });
}

// ✅ Call the async function to start the orchestrator
start();