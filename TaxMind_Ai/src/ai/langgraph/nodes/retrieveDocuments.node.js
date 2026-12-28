require('dotenv').config()
const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");
const { Pinecone } = require("@pinecone-database/pinecone");

// Gemini embedding model initialize karo
const ai = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-embedding-001",
  outputDimensionality: 3072,
});

// Pinecone client initialize karo
const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// Existing Pinecone index select karo
const index = pc.index({
  name: process.env.PINECONE_INDEX_NAME,
});

// Documents retrieve karne wala LangGraph node
async function retrieveDocuments(state) {
  // State se client ka question retrieve karo
  const question = state.question;

  // Question ki embedding generate karo
  const queryEmbeddings = await ai.embedQuery(question);

  // Pinecone mein semantic search perform karo
  const result = await index.query({
    topK: 3, // Top 3 relevant chunks retrieve karo

    // Sirf current client ke documents search karo
    filter: {
      clientId: state.clientId,
    },

    vector: queryEmbeddings,
    includeMetadata: true, // Chunk text aur metadata bhi retrieve karo
  });

  // Retrieved documents ko shared state mein update karo
  return {
    retrievedDocuments: result.matches || [],
  };
}

module.exports = { retrieveDocuments };
