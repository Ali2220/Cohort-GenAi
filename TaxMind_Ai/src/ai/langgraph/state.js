const { Annotation } = require("@langchain/langgraph");

// LangGraph workflow ki shared state define karo
const state = new Annotation.Root({
  // Client ka question
  question: Annotation({
    reducer: (prev, curr) => curr,
    default: () => "",
  }),

  // Current client ki ID
  clientId: Annotation({
    reducer: (prev, curr) => curr,
    default: () => "",
  }),

  // Pinecone se retrieve hone wale documents
  retrievedDocuments: Annotation({
    reducer: (prev, curr) => curr,
    default: () => [],
  }),

  // Check karo ke retrieved evidence sufficient hai ya nahi
  sufficientEvidence: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),

  // Gemini ka generated answer
  answer: Annotation({
    reducer: (prev, curr) => curr,
    default: () => "",
  }),

  // Check karo ke answer retrieved context se supported hai ya nahi
  isGrounded: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),

  // Human review required hai ya nahi
  requiresHuman: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),

  // Human review trigger hone ki reason
  escalationReason: Annotation({
    reducer: (prev, curr) => curr,
    default: () => "",
  }),
});

module.exports = { state };
