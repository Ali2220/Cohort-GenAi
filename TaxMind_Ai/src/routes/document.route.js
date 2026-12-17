const express = require("express");
const router = express.Router();
const { documentUpload } = require("../controllers/document.controller");

router.post("/", documentUpload);

module.exports = router;
