const express = require("express");
const router = express.Router();
const { generateFullAudiobook } = require("../controllers/workflowController");

router.post("/", generateFullAudiobook);

module.exports = router;
