const express = require("express");
const router = express.Router();
const { synthesize } = require("../controllers/ttsController");

router.post("/", synthesize);

module.exports = router;
