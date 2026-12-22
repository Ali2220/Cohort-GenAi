const {
  GoogleGenerativeAIEmbeddings,
  ChatGoogleGenerativeAI,
} = require("@langchain/google-genai");

const { Pinecone } = require("@pinecone-database/pinecone");

// Gemini embedding model initialize karo
const ai = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-embedding-001",
  outputDimensionality: 3072,
});

// Gemini chat model initialize karo
const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-3.5-flash-lite",
  temperature: 0.1,
});

// Pinecone client initialize karo
const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// Existing Pinecone index select karo
const index = pc.index({
  name: process.env.PINECONE_INDEX_NAME,
});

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

    // User ke question ki embedding generate karo
    const queryEmbeddings = await ai.embedQuery(question);

    // Pinecone mein semantic search perform karo
    const result = await index.query({
      topK: 3, // Top 3 relevant chunks retrieve karo

      // Sirf specified client ke documents search karo
      filter: {
        clientId,
      },

      vector: queryEmbeddings, // Query embedding provide karo
      includeMetadata: true, // Retrieved chunks ki metadata bhi lo
    });

    // Retrieved results console mein check karo
    console.log(result);

    // Retrieved chunks ka text combine karke context banao
    const context = result.matches.map((r) => r.metadata.text).join("\n\n");

    // Gemini ke liye prompt prepare karo
    const prompt = `Answer the question using only the context below. If the answer is not in the context, say you don't know.

Context:
${context}

Question: ${question.trim()}`;

    // Gemini se context ke basis par answer generate karwao
    const aiResponse = await model.invoke(prompt);

    // Generated answer client ko return karo
    return res.status(200).json({
      aiResponse: aiResponse.content,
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
