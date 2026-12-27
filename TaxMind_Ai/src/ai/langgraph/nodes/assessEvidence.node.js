// Retrieved documents ki relevance assess karo
async function assessEvidence(state) {
  // State se retrieved documents lo
  const docs = state.retrievedDocuments || [];

  // Minimum similarity score define karo
  const threshold = 0.5;

  // Threshold ke according relevant chunks filter karo
  const relevant = docs.filter((doc) => doc.score >= threshold);

  // Relevant documents na milne par human review trigger karo
  if (relevant.length === 0) {
    return {
      sufficientEvidence: false,
      escalationReason: "No relevant documents found above threshold",
      requiresHuman: true,
      retrievedDocuments: [],
    };
  }

  // Relevant documents milne par state update karo
  return {
    sufficientEvidence: true,
    requiresHuman: false,
    escalationReason: "",
    retrievedDocuments: relevant,
  };
}

module.exports = { assessEvidence };
