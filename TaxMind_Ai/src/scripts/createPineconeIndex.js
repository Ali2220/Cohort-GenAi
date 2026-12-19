require("dotenv").config();

const { Pinecone } = require("@pinecone-database/pinecone");

async function createIndex() {
  const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
  });

  await pc.createIndex({
    name: "taxmind-vectors",
    dimension: 3072,
    metric: "cosine",
    spec: {
      serverless: {
        cloud: "aws",
        region: "us-east-1",
      },
    },
  });

  console.log("Vector index created successfully!");
}

createIndex().catch(console.error);