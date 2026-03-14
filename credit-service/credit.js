const { consumer } = require("./kafka");

async function run() {

  await consumer.connect();

  await consumer.subscribe({
    topic: "verification_success"
  });

  await consumer.run({

    eachMessage: async ({ message }) => {

      const data = JSON.parse(message.value);

      console.log("Checking credit for user:", data.userId);

      console.log("Loan Approved");

    }

  });

}

run();