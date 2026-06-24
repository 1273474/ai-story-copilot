# Author Copilot – AI Powered Multilingual Audiobook Generator

An AI Engineering project that generates multilingual audiobooks from story ideas. Built to learn and demonstrate core AI Engineering concepts — LLM integration, prompt engineering, multilingual translation, and text-to-speech synthesis.

This project resembles the kind of internal AI tool that companies like **Pocket FM** build for content creators.

---

## What It Does

1. **Enter a story idea** → AI generates a complete short story
2. **Rewrite the story** → Choose from 5 styles (Emotional, Suspenseful, Funny, Expand, Shorten)
3. **Translate the story** → Support for English, Hindi, Tamil, German, French
4. **Convert to speech** → Microsoft Edge TTS generates natural-sounding audio
5. **Play and download** → Listen to or download the generated audiobook
6. **One-click audiobook** → Automates the entire pipeline with a single button

---

## Architecture

```
Frontend (Next.js)  →  Backend (Express)  →  AI Services
                                              ├── Gemini API (Story + Rewrite + Translation)
                                              └── Microsoft Edge TTS (Speech)
```

```
User enters idea
      ↓
POST /api/story/generate  →  Gemini generates story
      ↓
POST /api/rewrite         →  Gemini rewrites in chosen style
      ↓
POST /api/translate       →  Gemini translates to target language
      ↓
POST /api/tts             →  Microsoft Edge TTS generates audio
      ↓
Audio file served back to frontend
```

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | Next.js + React + TailwindCSS | Modern React framework with built-in routing |
| Backend | Node.js + Express | Simple, widely understood, easy to debug |
| AI (LLM) | Google Gemini API | Powerful, free tier, good multilingual support |
| Translation | Gemini API | LLM translation preserves literary style |
| TTS | Microsoft Edge Text-to-Speech | Neural voices, multilingual, reliable, free |

---

## Folder Structure

```
ai-story-copilot/
├── frontend/                  # Next.js application
│   └── src/
│       ├── app/               # Pages (App Router)
│       └── components/        # React components
│
├── backend/                   # Express.js server
│   └── src/
│       ├── config/            # Environment variables
│       ├── routes/            # API route definitions
│       ├── controllers/       # Request handling
│       ├── services/          # Business logic (AI calls)
│       ├── prompts/           # LLM prompt templates
│       └── middleware/        # Error handling, logging
│
├── learning/                  # AI Engineering curriculum
│   ├── Phase-0/               # Project Planning
│   ├── Phase-1/               # Story Generation (LLM basics)
│   ├── Phase-2/               # Rewrite (Prompt Engineering)
│   ├── Phase-3/               # Translation (Multilingual AI)
│   ├── Phase-4/               # Text-to-Speech
│   └── Phase-5/               # Workflow Automation
│
├── docs/                      # Additional documentation
├── README.md                  # This file
├── ARCHITECTURE.md            # Detailed architecture
├── API_REFERENCE.md           # API documentation
├── PROJECT_FLOW.md            # AI pipeline explanation
└── INTERVIEW_GUIDE.md         # 100+ interview questions
```

---

## How to Run

### Prerequisites

- Node.js 18+
- A [Gemini API key](https://aistudio.google.com/app/apikey) (free)


### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ai-story-copilot
```

### 2. Set up the backend

```bash
cd backend
npm install

# Copy the example env file and add your keys
cp .env.example .env
# Edit .env with your GEMINI_API_KEY
```

### 3. Set up the frontend

```bash
cd frontend
npm install
```

### 4. Run the application

In one terminal:
```bash
cd backend
npm run dev
```

In another terminal:
```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

- ✅ AI story generation from any idea
- ✅ 5 rewrite styles (Emotional, Suspenseful, Funny, Expand, Shorten)
- ✅ Translation to 5 languages (English, Hindi, Tamil, German, French)
- ✅ Neural text-to-speech with Microsoft Edge TTS
- ✅ Audio playback and download
- ✅ One-click full audiobook generation
- ✅ Complete learning curriculum included

---

## Future Improvements

If this were a real production system at Pocket FM, you would add:

- **Streaming responses** — Show text as the LLM generates it (Server-Sent Events)
- **Voice cloning** — Use XTTS v2 to clone specific narrator voices
- **Caching** — Cache generated stories and audio to avoid re-generating
- **Queue system** — Use a job queue (Bull/BullMQ) for long-running TTS tasks
- **Multiple chapters** — Split long stories into chapters with separate audio
- **Quality scoring** — Use another LLM call to evaluate story quality
- **A/B testing prompts** — Track which prompts produce better stories
- **Cost monitoring** — Track API usage and costs per request

---

## Why This Project Is Useful

1. **For learning** — Covers the core AI Engineering concepts: LLM integration, prompt engineering, translation, TTS
2. **For interviews** — Demonstrates practical AI engineering skills with production-quality code
3. **For portfolios** — A complete, working project that goes beyond a simple chatbot
4. **For understanding** — The learning folder contains a complete AI Engineering curriculum

---

## License

MIT
