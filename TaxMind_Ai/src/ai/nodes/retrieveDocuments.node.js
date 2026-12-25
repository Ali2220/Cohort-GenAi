const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");
const { Pinecone } = require("@pinecone-database/pinecone");

const ai = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-embedding-001",
  outputDimensionality: 3072,
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

const index = pc.index({
  name: process.env.PINECONE_INDEX_NAME,
});

async function retrieveDocuments(state) {
  const question = state.question;

  const queryEmbeddings = await ai.embedQuery(question);

  const result = await index.query({
    topK: 3,
    filter: {
      clientId: state.clientId,
    },
    vector: queryEmbeddings,
    includeMetadata: true,
  });

  return {
    retrievedDocuments: result.matches || [],
  };
}

module.exports = { retrieveDocuments };
