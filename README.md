# ECG AI Deck

Interactive executive slide deck for the ECG AI-powered loss reduction platform.

## Files

- `index.html` - Reveal.js slide deck
- `styles.css` - visual system and layout
- `script.js` - Reveal initialization and tooltip glossary
- `deck-check.png` - local verification screenshot

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/index.html`.

## Deploy on Vercel

This repo is a plain static site.

- Framework preset: `Other`
- Build command: leave empty
- Output directory: leave empty
- Root directory: `.`

Vercel can serve `index.html` directly from the repo root.
