# Cricket Session Tracker

Mobile-first cricket practice scoring app for live batting/bowling tracking, all-rounder ranking, and post-session reports.

## Scripts

- `npm run dev` - Start development server.
- `npm run lint` - Run ESLint checks.
- `npm run build` - Build production bundle.

## Run Locally

1. Install dependencies:
   - `npm install`
2. Start the app:
   - `npm run dev`
3. Open:
   - [http://localhost:3000](http://localhost:3000)

## Scoring Rules Implemented

- Session target per player: batting 10 overs + bowling 10 overs.
- Bowling:
  - Good Ball = `+1`
  - Bad Ball = `0`
  - Wicket on Good Ball = `+2`
  - Wicket on Bad Ball = `+1`
- Batting:
  - Runs are added directly.
  - Dismissal = `-5`
- Conduct:
  - Argument = `-2` from total session score.

All-rounder score is computed as:

`bowlingPoints + battingNetScore - conductPenalty`

## Persistence

- Data is stored in browser LocalStorage.
- Saved entities:
  - players
  - active session
  - completed session history

## Main App Routes

- `/` - Player management and session setup.
- `/session` - Live scoring mode.
- `/report` - Post-session summary and rankings.

## Project Context

Full product and data specification is documented in `project-context.md`.

## iPhone Usage (No Coding Needed)

Follow `IPHONE-SETUP.md` for a beginner-friendly deployment and install guide:
- Deploy to Vercel
- Open in iPhone Safari
- Add to Home Screen as an app icon
