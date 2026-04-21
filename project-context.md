# Cricket Session Tracker - Project Context

## 1) Project Name & Vision

**Project Name:** Cricket Session Tracker  
**Vision:** Build a mobile-first practice scoring app that lets a coach or player quickly log batting, bowling, and conduct events during net sessions, then review fair all-rounder rankings backed by transparent scoring rules.

This app is designed for short, repeatable practice sessions where each player gets opportunities in both disciplines and performance can be compared objectively.

## 2) Business Requirements (Source Of Truth)

### Session Structure
- Each player **bats for 10 overs** and **bowls for 10 overs**.
- One over is treated as **6 legal balls**.
- Session-level progress should surface balls/overs completed for batting and bowling per player.

### Bowling Scoring
- **Good Ball**: `+1` point to bowler.
- **Bad Ball**: `0` points to bowler.
- **Wicket on Good Ball**: `+2` points to bowler.
- **Wicket on Bad Ball**: `+1` point to bowler.

### Batting Scoring
- **Runs scored**: add directly to batting score.
- **Dismissal**: `-5` points from the batter's current session batting total.

### Conduct Rule
- **Argument** event: `-2` points from the player's **overall session score**.

### All-Rounder Score
The combined ranking score for each player is:

`allRounderScore = bowlingPoints + battingNetScore - conductPenalty`

Where:
- `bowlingPoints = (goodBalls * 1) + (goodBallWickets * 2) + (badBallWickets * 1)`
- `battingNetScore = totalRuns - (dismissals * 5)`
- `conductPenalty = arguments * 2`

## 3) Good Ball Logic (Zone Definition)

A bowling delivery is a **Good Ball** when its line/zone is one of:
1. `off_middle_stumps` (pitched on off or middle stump line)
2. `fourth_stump_line`
3. `leg_stump_line`

Any delivery outside these zones is **Bad Ball** (e.g., wide outside off, extreme leg, poor line/length for target zone).

### Logical Mapping

```ts
type BowlingZone =
  | "off_middle_stumps"
  | "fourth_stump_line"
  | "leg_stump_line"
  | "wide_off"
  | "wide_leg"
  | "full_toss_miss"
  | "short_miss"
  | "other";

const GOOD_BALL_ZONES: BowlingZone[] = [
  "off_middle_stumps",
  "fourth_stump_line",
  "leg_stump_line",
];
```

### Simplified Visual Guide (Bowler's End View)

```text
             OFF SIDE
   --------------------------------
   | Wide Off | 4th Stump | Off/Mid |
   |   Bad    |   Good    |  Good    |
   --------------------------------
   |  Leg Stump | Extreme Leg/Wide |
   |    Good    |       Bad         |
   --------------------------------
             LEG SIDE
```

## 4) Technical Stack

- **Framework:** Next.js `16.x` (App Router; project target compatible with Next.js 14+ architecture).
- **Language:** TypeScript `5.x`.
- **Styling:** Tailwind CSS `4.x`.
- **Icons:** Lucide React `1.x`.
- **State/Persistence (MVP):** Browser `LocalStorage` (no backend in initial release).
- **Linting:** ESLint `9.x` with Next.js config.

## 5) User Journeys

### Journey 1: Setup Session
1. Open app dashboard.
2. Add or edit player names.
3. Select/create session participants.
4. Start new session (session stored as active session).

### Journey 2: Live Scoring
1. Open Session Mode.
2. Select active batter and bowler.
3. Log bowling outcomes (Good Ball / Bad Ball / Wicket on Good Ball / Wicket on Bad Ball).
4. Log batting runs and dismissals.
5. Log conduct penalties (Argument) when needed.
6. View real-time all-rounder leaderboard and progress.

### Journey 3: Review Report
1. End session.
2. Navigate to report view.
3. Review stack-ranked players by all-rounder score.
4. Inspect batting and bowling metrics (including deductions).
5. Persist report snapshot in history.

## 6) Data Schema

```ts
type Player = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

type Delivery = {
  id: string;
  sessionId: string;
  bowlerId: string;
  batterId: string;
  outcome:
    | "good"
    | "bad"
    | "wicket_good_ball"
    | "wicket_bad_ball"
    | "wicket"; // legacy support
  zone?:
    | "off_middle_stumps"
    | "fourth_stump_line"
    | "leg_stump_line"
    | "wide_off"
    | "wide_leg"
    | "full_toss_miss"
    | "short_miss"
    | "other";
  timestamp: string;
};

type BattingEvent = {
  id: string;
  sessionId: string;
  batterId: string;
  runs: 0 | 1 | 2 | 3 | 4 | 6;
  timestamp: string;
};

type DismissalEvent = {
  id: string;
  sessionId: string;
  batterId: string;
  penalty: 5;
  timestamp: string;
};

type ConductEvent = {
  id: string;
  sessionId: string;
  playerId: string;
  type: "argument";
  penalty: 2;
  timestamp: string;
};

type Session = {
  id: string;
  name: string;
  participantIds: string[];
  status: "in_progress" | "completed";
  startedAt: string;
  endedAt?: string;
  activeBatterId?: string;
  activeBowlerId?: string;
  deliveries: Delivery[];
  battingEvents: BattingEvent[];
  dismissalEvents: DismissalEvent[];
  conductEvents: ConductEvent[];
};
```

## 7) Reporting Requirements

Post-session summary must include:
- Stack ranking of all participants by all-rounder score.
- Bowling stats per player:
  - total good balls
  - total wickets
  - good ball percentage
  - bowling strike rate (balls per wicket)
- Batting stats per player:
  - total runs
  - dismissal deductions
  - net batting score
- Conduct penalties count and total deduction.

## 8) Design Guidelines

### Visual Direction
- Mobile-first sports dashboard.
- Dark UI baseline with high-contrast cards.
- Action-driven controls optimized for thumb tapping.

### Color Palette
- **Background:** `#06140E` (deep field green)
- **Surface:** `#0D2017`
- **Primary Accent:** `#22C55E` (vibrant green)
- **Secondary Accent:** `#EAB308` (gold)
- **Danger/Penalty:** `#EF4444`
- **Text Primary:** `#ECFDF3`
- **Text Muted:** `#9FB8AA`

### Component Structure
- `PlayerManagerCard`: create/edit roster.
- `SessionControlPanel`: start/end session, active player selectors.
- `BowlingActionPad`: Good Ball, Bad Ball, Wicket on Good Ball, Wicket on Bad Ball buttons.
- `BattingActionPad`: run buttons and dismissal.
- `ConductActionPad`: argument penalty logging.
- `LiveLeaderboard`: score cards sorted by all-rounder score.
- `ReportStatGrid`: batting/bowling breakdown cards.

### UX Principles
- Keep critical scoring actions always visible above fold on mobile.
- Use large, color-coded action buttons.
- Provide immediate visual feedback after each event.
- Show penalties distinctly to avoid accidental misses.
- Preserve user data locally between refreshes.

## 9) Non-Functional Notes

- Deterministic stat computation: reporting should be derived from events, not duplicated mutable counters.
- LocalStorage schema version key should support future migrations.
- Client-side guards are required for `window` access to avoid SSR runtime errors in Next.js.

## 10) Mobile Distribution Strategy (Current)

### Primary Strategy (Implemented)
- Deploy web app on Vercel.
- Install on iPhone via Safari `Add to Home Screen`.
- App includes web manifest + iOS web app metadata for standalone launch behavior.

### Why this strategy
- Fastest path to real-world use on ground.
- No App Store review or native iOS build pipeline required for initial rollout.
- Uses existing LocalStorage persistence and current codebase unchanged in core logic.

### Current Mobile Packaging Readiness
- `manifest.webmanifest` provided via Next.js metadata route.
- App icon and Apple touch icon are generated at runtime.
- `display: standalone` mode configured for home-screen app experience.
