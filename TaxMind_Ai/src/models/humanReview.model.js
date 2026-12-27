const mongoose = require("mongoose");

const contextSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
    },

    documentName: {
      type: String,
    },

    chunkId: {
      type: String,
    },

    content: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const humanReviewSchema = new mongoose.Schema(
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

    reason: {
      type: String,
      required: true,
      trim: true
    },

    relevantContext: {
      type: [contextSchema],
      default: []
    },

    status: {
      type: String,
      enum: ["pending", "in_progress", "resolved"],
      default: "pending",
    },
  },
  { timestamps: true },
);

const humanReviewModel = mongoose.model("HumanReview", humanReviewSchema);

module.exports = humanReviewModel;
