const producer = require("../kafka");

async function startWorkflow(userId) {

  await producer.connect();

  await producer.send({
    topic: "start_verification",
    messages: [
      {
        value: JSON.stringify({ userId })
      }
    ]
  });

}

module.exports = { startWorkflow };