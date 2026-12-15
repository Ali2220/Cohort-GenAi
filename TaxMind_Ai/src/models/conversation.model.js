const mongoose = require("mongoose");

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
      required: true,
      trim: true,
    },

    sources: {
      type: Array,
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
