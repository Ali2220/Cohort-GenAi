const documentModel = require("../models/document.model");
const { z } = require("zod");

// Request body ki validation ke liye schema
const createDocumentSchema = z.object({
  clientId: z.string().min(1, "ClientId is required"),
  documentName: z.string().trim().min(1, "DocumentName is required"),
  documentType: z.string().trim().min(1, "DocumentType is required"),
  taxYear: z.number().int().min(1900),
  content: z.string().trim().min(1, "Content is required"),
});

// Document upload controller
const documentUpload = async (req, res) => {
  try {
    // Request body ko validate karo
    const validation = createDocumentSchema.safeParse(req.body);

    // Validation fail hone par errors return karo
    if (!validation.success) {
      return res.status(400).json({
        error: "Validation Error",
        details: validation.error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    // Validated data ko destructure karo
    const { clientId, documentName, documentType, taxYear, content } =
      validation.data;

    // Document ka record MongoDB mein create karo
    const newDocument = await documentModel.create({
      clientId,
      documentName,
      documentType,
      taxYear,
      originalContent: content,
      status: "pending", // AI processing abhi start nahi hui
    });

    // Successful response return karo
    res.status(201).json({
      message: "Document created Successfully.",
      _id: newDocument._id,
      status: newDocument.status,
    });
  } catch (err) {
    // Server-side error ko console mein log karo
    console.error("Document upload error:", err);

    // Client ko generic error response bhejo
    res.status(500).json({
      error: `Internal Server Error`,
    });
  }
};

module.exports = { documentUpload };
