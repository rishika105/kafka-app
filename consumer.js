import { kafka } from "./client.js";
const group = process.argv[2];
const consumer = kafka.consumer({ groupId: group });


const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "new-topic", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log({
        topic,
        partition,
        offset: message.offset,
        value: message.value.toString(),
      });
    },
  });
};

run().catch(console.error);
