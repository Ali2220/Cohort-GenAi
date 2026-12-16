const mongoose = require("mongoose");

const sourceSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },

    documentName: {
      type: String,
      required: true,
    },

    chunkId: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const conversationSchema = new mongoose.Schema(
  {
    clientId: {
      type: String,
      required: true,
    },

    question: {
      type: String,
      required: true,
      trim: true,
    },

    answer: {
      type: String,
      trim: true,
      default: ""
    },

    sources: {
      type: [sourceSchema],
      default: []
    },

    status: {
      type: String,
      enum: ["answered", "escalated"],
      default: "answered",
    },
  },
  { timestamps: true },
);

const ConversationModel = mongoose.model("Conversation", conversationSchema);

module.exports = ConversationModel;
