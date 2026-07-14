require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const client = new MongoClient(process.env.MONGO_URI);

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("Name:", err.name);
    console.error("Message:", err.message);
    console.error("Code:", err.code);
    console.error("Stack:", err.stack);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Tender.ai Backend is Running 🚀");
});

app.post("/api/tenders", async (req, res) => {
  try {
    const db = client.db("TenderAI"); // Change if your DB name is different
    const collection = db.collection("tenders");

    const result = await collection.insertOne(req.body);

    res.status(201).json({
      success: true,
      insertedId: result.insertedId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});