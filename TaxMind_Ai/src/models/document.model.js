const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    clientId: {
      type: String,
      required: true,
    },

    documentName: {
      type: String,
      required: true,
      trim: true,
    },

    documentType: {
      type: String,
      trim: true,
    },

    taxYear: {
      type: Number,
    },

    originalContent: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "processing", "processed", "failed"],
      default: "pending",
    },
  },
  { timestamps: true },
);

const DocumentModel = mongoose.model("Document", documentSchema);

module.exports = DocumentModel;
