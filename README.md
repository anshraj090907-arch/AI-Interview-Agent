# The Interview Agent — recreated implementation

A clean-room React/Vite implementation inspired by the public experience at `agent-asker.lovable.app`.

## What is included

- Profile selection with the synthetic cohort profiles shown by the public app.
- Adaptive technical interview flow.
- Multi-turn follow-up questions.
- Browser speech recognition when supported.
- Browser speech synthesis for the interviewer voice.
- Progress, timer, transcript, skip and end controls.
- Post-interview scorecard with strengths, gaps and next steps.
- LocalStorage persistence for the selected profile and interview state.
- Optional Node mock API at `POST /api/interview`.
- Responsive desktop/mobile layout.
- No proprietary Lovable source code, credentials or hidden backend are copied.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Optional API server

In another terminal:

```bash
npm run api
```

The API listens on `http://localhost:8787`.

Or run both:

```bash
npm run dev:full
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub

After extracting:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## Notes

This is a functional recreation of the public-facing product concept and visual hierarchy. The original public page exposes synthetic cohort data and states that the interview request is handled through `POST /api/interview`; the implementation here provides a local deterministic API and client fallback so it runs independently.
