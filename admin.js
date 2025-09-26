const {kafka} = require("./client")

async function init() {
  const admin = kafka.admin();
  console.log("Admin Connecting...");
  admin.connect();
  console.log("Admin Connection Success...");

  console.log("Creating topic new-topic");
  await admin.createTopics({
    topics: [
      {
        topic: "new-topic",
        numPartitions: 2,
      },
    ],
  });
  console.log("Topic created success");

  console.log("Disconnecting admin");
  await admin.disconnect();
}

init();
