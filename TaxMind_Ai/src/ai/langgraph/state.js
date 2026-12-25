const { Annotation } = require("@langchain/langgraph");

const state = new Annotation.Root({
  question: Annotation({ reducer: (prev, curr) => curr, default: () => "" }),
  clientId: Annotation({ reducer: (prev, curr) => curr, default: () => "" }),
  retrievedDocuments: Annotation({
    reducer: (prev, curr) => curr,
    default: () => [],
  }),
  sufficientEvidence: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),
  answer: Annotation({ reducer: (prev, curr) => curr, default: () => "" }),
  isGrounded: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),
  requiresHuman: Annotation({
    reducer: (prev, curr) => curr,
    default: () => false,
  }),
  escalationReason: Annotation({
    reducer: (prev, curr) => curr,
    default: () => "",
  }),
});

module.exports = { state };
