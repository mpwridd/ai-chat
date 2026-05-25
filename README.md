# AI Chat Assistant — Mimo V2.5 Pro

A beautiful AI chat application powered by Mimo V2.5 Pro.

## Features

- 🤖 Real-time streaming AI responses
- 💬 Multiple conversation threads
- 🌙 Dark/light mode
- 📝 Markdown rendering with syntax highlighting
- 💾 Local storage persistence
- 📱 Responsive design

## Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Mimo API key
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MIMO_API_KEY` | Your Mimo V2.5 Pro API key |
| `MIMO_BASE_URL` | API base URL |
| `MIMO_MODEL` | Model ID |

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI SDK
- Framer Motion
- React Markdown
