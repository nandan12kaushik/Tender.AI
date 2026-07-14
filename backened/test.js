require("dotenv").config();
const { MongoClient } = require("mongodb");

async function testConnection() {
  console.log("MONGO_URI:", process.env.MONGO_URI);

  const client = new MongoClient(process.env.MONGO_URI);

  try {
    console.log("Connecting to MongoDB...");
    await client.connect();

    console.log("✅ MongoDB Connected Successfully!");

    const result = await client.db("admin").command({ ping: 1 });
    console.log("Ping Result:", result);

  } catch (err) {
    console.error("❌ MongoDB Connection Error:");
    console.error(err);
  } finally {
    await client.close();
    console.log("Connection Closed.");
  }
}

testConnection();