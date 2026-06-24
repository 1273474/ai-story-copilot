// Express app setup
const express = require("express");
const cors = require("cors");
const path = require("path");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const storyRoutes = require("./routes/storyRoutes");
const rewriteRoutes = require("./routes/rewriteRoutes");
const translationRoutes = require("./routes/translationRoutes");
const ttsRoutes = require("./routes/ttsRoutes");
const workflowRoutes = require("./routes/workflowRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Serve generated audio files
app.use("/audio", express.static(path.join(__dirname, "../audio")));

app.use("/api/story", storyRoutes);
app.use("/api/rewrite", rewriteRoutes);
app.use("/api/translate", translationRoutes);
app.use("/api/tts", ttsRoutes);
app.use("/api/workflow", workflowRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use(errorHandler);

module.exports = app;
