# Campus Pace — The road to 21.1 km

Mobile-first React implementation of the supplied **Campus Pace – Final UI | Half Marathon** 30-page design. Includes the original splash art, logo and runner photos extracted from the supplied PDF; interactive screens use HTML/CSS and React components. The font is a system sans-serif approximation of the outlined design font, and icons are recreated as SVGs. The desktop view is a centered mobile-size application, not a separate desktop dashboard.

## Run on your Mac (VS Code)

Install Node.js 22 LTS (Node 20.19+ also works). Unzip the archive, open the `campus-pace` folder in VS Code, and run in its terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). To view on a phone connected to the same Wi-Fi: `npm run dev -- --host 0.0.0.0`, then use the network URL Vite prints.

```bash
npm test
npm run build
npm run preview
```

`npm test` uses Node's built-in test runner and does not require npm dependencies. `npm run build` generates the static site in `dist/`. The install creates a lockfile; commit it to Git after verifying the build. There is no API key or environment variable required.

## Push to GitHub, then deploy to Vercel

Create an empty repository named `campus-pace` in GitHub. In the VS Code terminal, from the project folder:

```bash
git init
git add .
git commit -m "Implement Campus Pace half-marathon app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/campus-pace.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If the repository already exists locally, use its existing remote instead. Then open https://vercel.com/new, import the GitHub repository, select **Vite** as framework, use `npm install` as install command (or leave automatic), `npm run build` as build command and `dist` as output directory. Set the root directory to the folder containing `package.json` (repo root if you committed the folder contents). Deploy. Subsequent pushes to main can trigger redeployments via the Git integration. The included `vercel.json` supplies the build/output settings; hash navigation does not require server-side routes. Vercel's UI wording may change.

## App behavior

- Splash transitions after 1.7 seconds; first-time users enter onboarding, returning users enter Today (or a paused unfinished workout).
- Onboarding selects a level and 1–3 non-consecutive training days, edits college hours/exam and assignment notes, reviews sessions and confirms the week. This is a single illustrative foundation week, not a personalized multi-week prescription.
- Today/Plan/Progress/Profile tabs, session details, elapsed workout timer, pause, resume, finish, manual duration and distance, effort and journal logging, completion and progress are connected. Completing a run updates the stored session and counts. Completed sessions cannot be logged twice.
- Recovery, low energy, pending workouts and same-day rescheduling work with class-end and track-closing constraints; unavailable slots remain pending. Exam dates/notes are recorded for review but aren't automatically parsed into scheduling restrictions. User controls availability manually.
- Journal, race date/checklist, reminder enable/timing preferences, and privacy page use browser storage. Preferences affect the in-app reminders view; background push notifications and automatic scheduling are not implemented.
- Animations use CSS (splash, transitions, buttons, switches, progress ring/bars, completion, toast). Reduced-motion preferences are respected.
- Data is local to this browser/device, not encrypted or synced. No authentication, backend, GPS, wearable integration, cloud database, or true notifications. Distance and pace are intentionally not fabricated; enter distance manually on Log Session. The sample persona Mukund and km units are retained from the PDF. Privacy & units includes an explicit reset action for testing first-run onboarding. No fake account login or external service is included.
- Screen URLs use hash labels for debugging; reload always enters the splash then restores the dashboard/unfinished run, rather than reopening temporary forms. In-app back/cancel controls are the intended navigation; browser Back from a transient form returns to a safe entry screen to avoid stale drafts.

## Project layout

```
public/assets/       Original images from the supplied PDF
src/App.jsx          Screen views, navigation and interactions
src/model.js         Training and timer logic, screen identifiers
src/styles.css       Theme, responsive layout, animation
src/main.jsx         React entry point
index.html          Vite HTML entry point
vercel.json          Vercel configuration
tests/model.test.mjs Node tests
SCREEN-MAP.md        All 30 screens and acceptance checks
```

## Verification status

Node model tests pass; JSX was transpiled with the installed TypeScript transpiler without syntax errors. npm registry access failed (DNS/network error), so dependencies could not be installed and the final Vite production build was not run here. A Chromium end-to-end attempt was blocked by its administrator URL restriction; interactive browser tests are therefore not verified. Run the local build and acceptance checklist before public deployment. Do not treat this prototype as a production health or training service.
