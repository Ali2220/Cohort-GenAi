const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");
const { chunkDocument } = require("./chunk.service");
const documentModel = require("../models/document.model");
const { Pinecone } = require("@pinecone-database/pinecone");

async function generateEmbeddings(documentId) {
  // MongoDB se document retrieve karo
  const document = await documentModel.findById(documentId);

  if (!document) {
    throw new Error("Document Not found!");
  }

  try {
    // Document processing start karo
    await documentModel.findByIdAndUpdate(documentId, {
      status: "processing",
    });

    // Document ko chunks mein divide karo
    const chunks = await chunkDocument(documentId);

    if (!chunks.length) {
      throw new Error("No chunks generated");
    }

    // Gemini embedding model initialize karo
    const ai = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GEMINI_API_KEY,
      model: "gemini-embedding-001",
      outputDimensionality: 3072,
    });

    // Har chunk ki embedding generate karo
    const vectors = await ai.embedDocuments(
      chunks.map((chunk) => chunk.pageContent),
    );

    // Pinecone client initialize karo
    const pc = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
    });

    // Existing Pinecone index select karo
    const index = pc.index({
      name: process.env.PINECONE_INDEX_NAME,
    });

    // Pinecone ke liye vector records prepare karo
    const records = chunks.map((chunk, i) => ({
      id: chunk.metadata.chunkId,
      values: vectors[i],
      metadata: {
        clientId: chunk.metadata.clientId,
        documentId: chunk.metadata.documentId,
        documentType: chunk.metadata.documentType,
        taxYear: chunk.metadata.taxYear,
        documentName: chunk.metadata.documentName,
        chunkId: chunk.metadata.chunkId,
        chunkIndex: chunk.metadata.chunkIndex,
        text: chunk.pageContent,
      },
    }));

    // Saare vectors Pinecone mein store karo
    await index.upsert({
      records,
    });

    // Processing successfully complete hone par status update karo
    await documentModel.findByIdAndUpdate(documentId, {
      status: "processed",
    });

    return {
      message: "Embeddings generated and stored successfully",
      documentId,
      totalChunks: chunks.length,
      totalVectors: records.length,
    };
  } catch (err) {
    // Processing fail hone par status update karo
    await documentModel.findByIdAndUpdate(documentId, {
      status: "failed",
    });

    throw err;
  }
}

module.exports = { generateEmbeddings };
