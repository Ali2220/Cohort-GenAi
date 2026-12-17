const documentModel = require("../models/document.model");
const { z } = require("zod");

const createDocumentSchema = z.object({
  clientId: z.string().min(1, "ClientId is required"),
  documentName: z.string().trim().min(1, "DocumentName is required"),
  documentType: z.string().trim().min(1, "DocumentType is required"),
  taxYear: z.number().int().min(1900),
  content: z.string().trim().min(1, "Content is required"),
});

// documentUpload controller
const documentUpload = async (req, res) => {
  try {
    const validation = createDocumentSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Validation Error",
        details: validation.error.errors.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    const { clientId, documentName, documentType, taxYear, content } =
      validation.data;

    const newDocument = await documentModel.create({
      clientId,
      documentName,
      documentType,
      taxYear,
      originalContent: content,
      status: "pending",
    });

    res.status(201).json({
      message: "Document created Successfully.",
      _id: newDocument._id,
      status: newDocument.status,
    });
  } catch (err) {
    res.status(500).json({
      error: `Internal Server Error: ${err}`,
    });
  }
};

module.exports = { documentUpload };
