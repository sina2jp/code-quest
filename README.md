# Code Quest

A learning web app that teaches **vibe coding** (building software by describing it to an AI) and **making video games**, with a Zelda: Ocarina of Time remake look. Navi the fairy teaches. Link is the hero. Writing a prompt is "playing a song" for the AI.

> Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.

## What's inside (v2: simple by design)
Every kid screen asks one question or offers one action, with at most 4 big controls (plus Back and a small gear), at most 2 short sentences, text of 20px or more, 48px touch targets and bright backgrounds.

- **Home**: a big 🎮 **Make a game** button, a smaller ✨ **Learn the magic** button, and the **My games** shelf. The gear holds sound, the Look (Hyrule or Starlit Grove) and the grown-up corner.
- **Make a game** (about 11 taps from Home to a playable game): his idea (type it, say it with dictation, or pick one of 6 picture cards), then one picture question each for hero, goal, challenge, losing, controls, world (place and music) and extras, with a progress dot per step and a little game card that grows beside the questions. Then **"How will we know it works?"**: 4–6 checks made from his answers that he can remove or add to. Then **the song**: the real prompt as colored lines (Hero · Goal · Challenge · Lose · Controls · World · Extras · Test); tapping a line explains why it is there and lets him edit it. **Build my game ✨** forges it:
  - with an AI key, the newest strong model writes one complete game on the shared engine (kit sprites passed in as data URLs, `window.quest` test hooks); Code Quest runs his checks automatically, asks for one fix if needed, and otherwise falls back to a practice build;
  - without a key, a polished **practice build**: the closest of 6 genres (collect, dodge, platformer, shooter, catcher, maze/boss arena) configured with every answer: hero, enemy, goal and count, hearts or timer, controls, world, music, speed, extras and title.
  - **Play and test**: the game big, the checks ticking automatically beside it, and *Play again*, *Change one thing* (one box plus 4 chips from his design; the coach only asks when a change is vague; Undo after a change) and *Save*. Saving names the game (with a suggestion), opens a chest and offers **Play on your phone** (QR: practice games travel as their tiny design, AI games as compressed code). My games keeps the design and the song, with **Remix**.
- **Learn the magic**: 10 short lessons on a 10-dot bar (no map): exact instructions, clear vs vague songs, a button that says hi, one change + Undo, score = a variable, events, rules (if), loops and timers, bugs (Dark Link's typo), and planning a game (which opens Make a game). Each has a one-sentence idea, one action, one automatic check, a chest and a one-tap reflection. Make a game is never locked.
- **Secret Treasures**: 19 hidden Gold Skulltula tokens (golden beetles in the Starlit Grove look): 6 hidden spots to find and 13 achievements. The token counter in the top bar opens the House of Skulltula (found count, cryptic hints, progress bars, my tickets). Every N tokens (default 3) earn a Reward Ticket: he picks a real-world reward from the grown-up's list, the ticket says "Show a grown-up!", and the grown-up approves it with the PIN. Shared with Math Arena and Language Quest on the same site through `familyApps.rewards.v1` (the list and rules) and `familyApps.tickets.v1` (every app's tickets, newest 200); a weekly cap counts tickets from all apps. Grown-ups edit it in Parent corner → Rewards.
- **More lessons (classic)**: one small link at the end of the Learn path opens the original 52 lessons (Vibe Coding Trail 33 + Game Builder Trail 19, plus 9 bosses), Navi's Practice (217 questions), the Workshop with 12 templates, the classic gallery and the Fairy Ocarina.
- **Parent corner** (gear → For grown-ups, PIN): games he designed (idea, AI or practice, versions), his typed ideas and change requests, Learn progress, the classic report (prompts, versions, reflections, growing habits, override rate, personal-info flags, "Ask him to show you…"), AI key setup, models, usage meter and the family-wide daily cap, backup and restore, settings.

## Files
`index.html`, `app.js`, `app.css` (fonts inlined), `sw.js`, `manifest.webmanifest`, `icons/`, `kit/` (the Hyrule kit's skin.js, music.js, ocarina.js and `pack.js` with the kit images as data URLs), `templates/` (the 4 game templates as standalone files), `README.md` and `source.zip`.

## Deploy (GitHub Pages)
Upload the contents of this folder as the repository root (for example `sina2jp/code-quest`), then turn on Pages for the main branch. The app is fully static.

## First run (grown-up)
1. Open the **gear → For grown-ups** (the Parent corner). The starting PIN is **0000**; you must choose your own PIN right away.
2. In **AI & key**, paste an Anthropic API key and press **Test key**. Set a monthly spend limit in the Anthropic console as well.
   - The key is stored only in this browser, in localStorage `familyApps.anthropicKey.v1` (shared by the family apps on the same site, stored as the plain key string). It is never included in backups, and the player's apps cannot read it.
   - Models are detected automatically: on saving the key (and on first use) Code Quest calls `GET /v1/models` and picks the newest Haiku as the fast model (coach, small FIND/REPLACE edits) and the newest Sonnet (else Opus) as the strong model (whole games, fixes). A model-not-found error triggers one re-detect. **Test key** shows the models picked; all fields stay editable.
   - Use a separate Anthropic Console workspace with a LOW monthly spend limit and a workspace-scoped key. Any page on the same site can read the key, so the Console limit is the real protection.
   - Daily cap: $0.50 by default, counted across ALL family apps (localStorage `familyApps.usage.v1`). The Build button shows the songs left today; when they run out, the game is a practice build and the screen says why.
3. Without a key, lessons, quizzes and the template playground all work in practice mode; the app explains what the key unlocks.

## Safety
- AI-made code runs only in a sandboxed iframe: `sandbox="allow-scripts"` (never `allow-same-origin`), `srcdoc`, and a CSP meta tag that blocks all network: `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:`.
- The app's own CSP also stops frames from navigating to other sites. External links are removed from generated code; link clicks are blocked.
- Loops get a parse-based guard (also braceless loops like `while (x) x++;`), timer floods are capped, and a heartbeat watchdog destroys and recreates a frame that stops answering for 1.5 s, then offers the last version that ran cleanly. Stop destroys the frame.
- Text from the AI is always rendered as text on the main page (reply, code view, line notes, explanations); tests inject `<img onerror>` into each surface.
- Personal info (names, addresses, schools, phones, emails) is swapped out of songs before anything is sent, with a kind note and a flag for the parent.
- The kid-safe system prompts ask the AI for age-appropriate content only and never to ask for personal information.
- The automated tests run malicious snippets that try to read the key, localStorage, IndexedDB, cookies and the parent page, and to reach the network by fetch, XHR, WebSocket, beacon, images, scripts, styles, iframes, forms, popups and navigation. All are blocked.

## Data
- Projects, versions and the report: IndexedDB `codeQuest.db`. Settings and progress: localStorage keys starting with `codeQuest.` (with a schema version and migrations).
- If saving fails, a banner warns and offers a backup. **Download backup** makes one JSON file; **Import** asks for confirmation before replacing data. Use it to move progress between the Mac and the iPhone.

## Install as an app
- **iPhone (Safari)**: Share button, then "Add to Home Screen".
- **Mac (Chrome)**: the install icon at the right of the address bar, or the menu, then "Cast, save, and share", then "Install page as app".
Lessons work offline after the first visit (service worker).

## Build from source
`source.zip` holds the full source, the build script and the tests.
```
npm i esbuild playwright-core @sparticuz/chromium
python3 -m pip install --user pillow
node build.mjs          # writes dist/ and the single-file preview; fails on any packaging-rule or scrub hit
node tests/v2.mjs       # v2 walkthrough at 1440x900 and 390x844 (screen rules, 11-tap path, genres, AI mock, file:// and subpath boot)
node tests/genres.mjs   # every practice genre: sprites drawn, every success check, win/lose/restart
node tests/secrets.mjs  # Secret Treasures: every secret once, ticket math, weekly cap across apps, PIN gate, shared keys
node tests/e2e.mjs      # classic lessons, security probes, offline, opaque-origin and viewer checks, with a local mock Anthropic server
```
The tests use `@sparticuz/chromium` (a portable headless Chromium); any Playwright-compatible Chromium works too.

## Credits
Art, music, sound effects and the ocarina come from the family "Hyrule kit" (original tunes; no Nintendo melodies). Fonts: Cinzel Decorative, Cinzel and Nunito, SIL Open Font License (see `kit/fonts/OFL-licenses.txt`).
