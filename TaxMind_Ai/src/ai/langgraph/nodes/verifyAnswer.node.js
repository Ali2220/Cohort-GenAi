const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");

// Gemini verification model initialize karo
const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY,
    model: "gemini-3.5-flash-lite",
    temperature: 0.1,
});

// Generated answer ko verify karne wala node
async function verifyAnswer(state) {
    // Retrieved documents ka text combine karke context banao
    const context = state.retrievedDocuments
        .map((d) => d.metadata.text || "")
        .join("\n\n---\n\n");

    // Gemini ko answer verification ke liye instructions do
    const aiResponse = await model.invoke([
        {
            role: "system",
            content: `You are a strict verification assistant. Your ONLY job is to check whether the AI-generated answer is fully supported by the provided context.

Rules:
1. Every factual claim in the answer MUST be present in the context.
2. Numbers, dates, and names in the answer MUST match the context.
3. If the answer says "I don't know" or refuses to answer, that is GROUNDED (valid).
4. If ANY claim is not supported by the context, the answer is UNGROUNDED.
5. Do NOT judge whether the answer is "good" or answers the question — ONLY judge groundedness against the context.

Respond with EXACTLY one word: "GROUNDED" or "UNGROUNDED".
            `,
        },
        {
            role: "human",
            // Retrieved context aur generated answer provide karo
            content: `Context:
      ${context}

      Answer to verify:
      ${state.answer}`,
        },
    ]);

    // Gemini ka verification result normalize karo
    const verdict = aiResponse.content.trim().toUpperCase();

    // Check karo ke answer grounded hai ya nahi
    const isGrounded =
        verdict.includes("GROUNDED") && !verdict.includes("UNGROUNDED");

    // Answer unsupported hone par human review trigger karo
    if (!isGrounded) {
        return {
            isGrounded: false,
            requiresHuman: true,
            escalationReason:
                "Answer contains claims not supported by retrieved documents",
        };
    }

    // Answer grounded hone par state update karo
    return {
        isGrounded: true,
        requiresHuman: false,
    };
}

module.exports = { verifyAnswer };
