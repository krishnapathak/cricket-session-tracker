# iPhone Setup Guide (Beginner Friendly)

Use this guide to run Cricket Session Tracker on your iPhone like an app icon.

## What you will do

1. Put the app online for free (Vercel).
2. Open it on iPhone in Safari.
3. Add it to your Home Screen.

No Xcode, no coding, no App Store upload needed for this method.

## Part A - Put app online (one-time on laptop)

### 1) Create accounts
- Create GitHub account: <https://github.com>
- Create Vercel account: <https://vercel.com> (sign in with GitHub)

### 2) Upload code to GitHub
Open Terminal in this project folder and run:

```bash
cd "/Users/krishna.pathak/Documents/Personal/CricketGroundSessionTracker"
git init
git add .
git commit -m "Initial cricket tracker app"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/cricket-session-tracker.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your real GitHub username.

If repo does not exist yet, create it first on GitHub with name `cricket-session-tracker`.

### 3) Deploy on Vercel
- Go to <https://vercel.com/new>
- Import your `cricket-session-tracker` repo
- Click **Deploy**
- Wait until deployment is complete
- You will get a URL like:
  - `https://cricket-session-tracker.vercel.app`

Save this URL. This is your app link.

## Part B - Install on iPhone Home Screen

### 1) Open Safari on iPhone
- Open your Vercel URL in Safari.

### 2) Add to Home Screen
- Tap the **Share** button.
- Scroll and tap **Add to Home Screen**.
- Name it `Cricket Tracker`.
- Tap **Add**.

Now you will see an app icon on your iPhone Home Screen.

## Part C - Use on ground

- Tap the `Cricket Tracker` icon.
- Add players on setup screen.
- Start session.
- Score live.
- End session and review report.

## Important notes

- Data is saved in your iPhone browser storage (LocalStorage).
- If you clear Safari website data, session history may be removed.
- Use the same iPhone for continuity.

## If app does not open

1. Confirm internet is working.
2. Open the Vercel URL in Safari first.
3. If old version appears:
   - close the app from app switcher
   - open again
   - or remove icon and re-add from Safari.
