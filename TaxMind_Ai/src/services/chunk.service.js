const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const { Document } = require("@langchain/core/documents");
const documentModel = require("../models/document.model");

// Document ko chunks mein divide karo
async function chunkDocument(documentId) {
  // MongoDB se specific document retrieve karo
  const document = await documentModel.findById(documentId);

  if (!document) {
    throw new Error("Document not found");
  }

  // Content aur metadata ko LangChain Document mein convert karo
  const langchainDocument = new Document({
    pageContent: document.originalContent,
    metadata: {
      clientId: document.clientId,
      documentId: document._id.toString(),
      documentName: document.documentName,
      documentType: document.documentType,
      taxYear: document.taxYear,
    },
  });

  // Chunk size aur overlap configure karo
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 600,
    chunkOverlap: 100,
  });

  // Original document ko multiple chunks mein divide karo
  const chunks = await splitter.splitDocuments([langchainDocument]);

  // Har chunk ko unique ID aur index assign karo
  const chunksWithIds = chunks.map((chunk, index) => ({
    ...chunk,
    metadata: {
      ...chunk.metadata,
      chunkId: `${document._id}-chunk-${index}`,
      chunkIndex: index,
    },
  }));

  return chunksWithIds;
}

module.exports = { chunkDocument };
