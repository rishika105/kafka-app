import { kafka } from "./client.js";
import readLine from "readline";

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const producer = kafka.producer();

async function run() {
  console.log("Connecting producer...");
  await producer.connect();
  console.log("✅ Producer connected!");

  rl.setPrompt("> ");
  rl.prompt();

  rl.on('line', async (line) => {
    const [riderName, location] = line.trim().split(' ');

    if (!riderName || !location) {
      console.log("⚠ Please provide both rider name and location");
      rl.prompt();
      return;
    }

    await producer.send({
      topic: "new-topic",
      messages: [
        { 
          partition: location.toLowerCase() === "north" ? 0 : 1,
          key: "location-update",
          value: JSON.stringify({ name: riderName, loc: location })
        }
      ],
    });

    console.log("✅ Message sent!");
    rl.prompt();
  }).on("close", async () => {
    console.log("\nDisconnecting producer...");
    await producer.disconnect();
    console.log("✅ Producer disconnected. Goodbye!");
    process.exit(0);
  });
}

run().catch(console.error);
