const express = require("express");
const router = express.Router();
const { rewrite } = require("../controllers/rewriteController");

router.post("/", rewrite);

module.exports = router;
