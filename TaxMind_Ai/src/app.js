const express = require("express");
const app = express();
const documentRoutes = require("./routes/document.route");
const conversationRoutes = require("./routes/conversation.route")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/documents", documentRoutes);
app.use("/api/ask", conversationRoutes)

module.exports = app;
