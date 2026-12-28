const { StateGraph, START, END } = require("@langchain/langgraph");
const { state } = require("./state");

const { retrieveDocuments } = require("./nodes/retrieveDocuments.node");
const { assessEvidence } = require("./nodes/assessEvidence.node");
const { generateAnswer } = require("./nodes/generateAnswer.node");
const { verifyAnswer } = require("./nodes/verifyAnswer.node");
const { humanReview } = require("./nodes/humanReview.node");

// Evidence assess hone ke baad decide karta hai ke next node konsa hoga.
function routeAfterAssess(state) {
  // Agar evidence insufficient hai ya human review required hai.
  if (state.requiresHuman || !state.sufficientEvidence) {
    return "humanReview";
  }

  // Evidence sufficient hai, isliye answer generate karo.
  return "generateAnswer";
}

// Answer verify hone ke baad decide karta hai ke workflow continue hoga ya end.
function routeAfterVerification(state) {
  // Agar answer grounded nahi hai ya human review required hai.
  if (!state.isGrounded || state.requiresHuman) {
    return "humanReview";
  }

  // Answer verified hai, workflow complete karo.
  return END;
}

// StateGraph create karke tamam nodes register kar rahe hain.
const graph = new StateGraph(state)
  .addNode("retrieveDocuments", retrieveDocuments)
  .addNode("assessEvidence", assessEvidence)
  .addNode("generateAnswer", generateAnswer)
  .addNode("verifyAnswer", verifyAnswer)
  .addNode("humanReview", humanReview)

  // Workflow START hone par documents retrieve karo.
  .addEdge(START, "retrieveDocuments")

  // Documents retrieve hone ke baad evidence assess karo.
  .addEdge("retrieveDocuments", "assessEvidence")

  // Evidence ke result ke mutabiq next node select karo.
  .addConditionalEdges("assessEvidence", routeAfterAssess, {
    generateAnswer: "generateAnswer",
    humanReview: "humanReview",
  })

  // Answer generate hone ke baad usko verify karo.
  .addEdge("generateAnswer", "verifyAnswer")

  // Verification ke result ke mutabiq workflow route karo.
  .addConditionalEdges("verifyAnswer", routeAfterVerification, {
    humanReview: "humanReview",
    [END]: END,
  })

  // Human review create hone ke baad workflow end karo.
  .addEdge("humanReview", END);

// Graph ko executable workflow mein convert kar rahe hain.
const app = graph.compile();

// Compiled graph export kar rahe hain taake controller ya test file mein use ho sake.
module.exports = { app };
