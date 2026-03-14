const { consumer, producer } = require("./kafka");

async function run() {

  await consumer.connect();
  await producer.connect();

  await consumer.subscribe({
    topic: "start_verification"
  });

  await consumer.run({

    eachMessage: async ({ message }) => {

      const data = JSON.parse(message.value);

      console.log("Verifying user:", data.userId);

      await producer.send({
        topic: "verification_success",
        messages: [{ value: JSON.stringify(data) }]
      });

    }

  });

}

run();