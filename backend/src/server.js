// Server entry point
const app = require("./app");
const config = require("./config");

app.listen(config.port, () => {
  console.log(`\n🚀 Author Copilot Backend running on http://localhost:${config.port}`);
  console.log(`📝 Story API:      POST http://localhost:${config.port}/api/story/generate`);
  console.log(`✏️  Rewrite API:    POST http://localhost:${config.port}/api/rewrite`);
  console.log(`🌐 Translate API:  POST http://localhost:${config.port}/api/translate`);
  console.log(`🔊 TTS API:        POST http://localhost:${config.port}/api/tts`);
  console.log(`🎵 Workflow API:   POST http://localhost:${config.port}/api/workflow`);
  console.log(`❤️  Health Check:   GET  http://localhost:${config.port}/api/health\n`);
});
