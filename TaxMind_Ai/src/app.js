const express = require("express");
const app = express();
const documentRoutes = require("./routes/document.route");
const { chunkDocument } = require("./services/chunk.service");
const { generateEmbeddings } = require("./services/embedding.service");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/documents", documentRoutes);

module.exports = app;
