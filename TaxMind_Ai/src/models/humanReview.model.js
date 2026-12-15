const mongoose = require("mongoose");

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
    },

    relevantContext: {
      type: Array,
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
