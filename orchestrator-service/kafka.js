const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "orchestrator",
  brokers: ["localhost:9092"]
});

const producer = kafka.producer();

module.exports = producer;