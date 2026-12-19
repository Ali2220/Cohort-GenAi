require("dotenv").config();

const connectDB = require("../db/db");
const { generateEmbeddings } = require("../services/embedding.service");

async function testIngestion() {
  try {
    await connectDB();

    const result = await generateEmbeddings(
      "6b2430bffc7eab458f0647e1"
    );

    console.log(result);
    process.exit(0);

  } catch (error) {
    console.error("Ingestion failed:", error);
    process.exit(1);
  }
}

testIngestion();