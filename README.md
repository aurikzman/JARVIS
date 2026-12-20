# JARVIS AI Desktop

A standalone futuristic desktop dashboard starter built with Vite, HTML, CSS and JavaScript.

## Run locally
1. Install Node.js (18+ recommended).
2. Extract this ZIP.
3. Open a terminal in this folder.
4. Run `npm install`
5. Run `npm run dev`
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Features
- Responsive sci-fi dashboard UI
- Animated CSS AI core and holographic avatar illustration
- Live local clock
- Chat UI with local demo command responses
- Browser speech recognition (Chrome/Edge support varies)
- Speech synthesis responses
- Quick launch links and settings

## Important
This is a front-end starter, not a connected AI agent yet. Chat replies are local demo responses. For real AI, create a backend endpoint (for example `/api/chat`) and call it from `src/main.js`. Keep provider API keys on the server; never expose secrets in browser JavaScript.

Microphone recognition requires browser support and usually HTTPS or localhost permission. Weather, real device telemetry, persistent memory, and smart-home controls are placeholders until connected to their respective services.
