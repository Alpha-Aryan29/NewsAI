# AI News Summarizer

Modern, responsive AI-powered news summarizer with dark/light theme, multilingual UI (English/Hindi/Marathi), and text‑to‑speech (TTS).

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) (Optional) Add real-time news API key
echo VITE_GNEWS_API_KEY=your_gnews_api_key_here > .env

# 3) Run locally
npm run dev

# 4) Build & preview
npm run build
npm run preview
```

## Environment

Create a `.env` file (or `.env.local`) in the project root:

```env
VITE_GNEWS_API_KEY=your_gnews_api_key_here
```

If no API key is provided, the app will fall back to mock articles.

## Netlify Deployment

- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing: ensured via `public/_redirects` (copied to `dist/_redirects`)
- Add env var in Site settings → Build & deploy → Environment if using real-time news:
  - `VITE_GNEWS_API_KEY = <your key>`
