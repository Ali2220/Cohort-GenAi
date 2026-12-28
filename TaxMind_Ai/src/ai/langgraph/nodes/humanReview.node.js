const humanReviewModel = require("../../../models/humanReview.model");

async function humanReview(state) {

    // Retrieved Pinecone documents ko HumanReview schema ke format mein convert kar rahe hain.
    const relevantContext = state.retrievedDocuments.map((doc) => ({
        // MongoDB document ki ID
        documentId: doc.metadata.documentId,

        // Original document ka naam
        documentName: doc.metadata.documentName,

        // Specific chunk ki unique ID
        chunkId: doc.metadata.chunkId,

        // Chunk ka actual text/content
        content: doc.metadata.text
    }));

    // Accountant ke review ke liye MongoDB mein request save kar rahe hain.
    const newHumanReview = await humanReviewModel.create({
        clientId: state.clientId,
        question: state.question,
        reason: state.escalationReason,
        relevantContext: relevantContext,
        status: "pending",
    });

    // Graph ki state update kar rahe hain aur client ko escalation message return kar rahe hain.
    return {
        requiresHuman: true,
        answer:
            "This question requires an accountant's review. I've forwarded your request to our accounting team.",
    };
}

module.exports = { humanReview };