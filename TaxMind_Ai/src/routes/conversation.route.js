const express = require('express')
const { askQuestion } = require('../controllers/conversation.controller')
const router = express.Router()

router.post('/', askQuestion)

module.exports = router