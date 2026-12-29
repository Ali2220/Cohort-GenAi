const {
  GoogleGenerativeAIEmbeddings,
  ChatGoogleGenerativeAI,
} = require("@langchain/google-genai");

const { Pinecone } = require("@pinecone-database/pinecone");
const { app } = require("../ai/langgraph/graph");

// POST - /api/ask
const askQuestion = async (req, res) => {
  try {
    // Request body se question aur clientId retrieve karo
    const { question, clientId } = req.body;

    // Check karo ke required fields available hain
    if (!question || !question.trim() || !clientId) {
      return res.status(400).json({
        error: "Question and ClientId are required",
      });
    }

    const aiResponse = await app.invoke({
      question: question,
      clientId: clientId,
    });

    // Generated answer client ko return karo
    return res.status(200).json({
      aiResponse: aiResponse.answer,
    });
  } catch (err) {
    // Error ko server console mein log karo
    console.log("AskQuestion Controller Error: ", err.message);

    // Client ko generic error response bhejo
    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

module.exports = { askQuestion };
