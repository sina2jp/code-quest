# Code Quest

A learning web app that teaches **vibe coding** (building software by describing it to an AI) and **making video games**, with a Zelda: Ocarina of Time remake look. Navi the fairy teaches. Link is the hero. Writing a prompt is "playing a song" for the AI.

> Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.

## What's inside (v3: build, don't just play)
Every kid screen asks one question or offers one action, with at most 4 big controls (plus Back, a small gear and the wallet counter), at most 2 short sentences, text of 20px or more, 48px touch targets and bright backgrounds. **There is no free play:** every game in the kid flow runs as a demo that a robot plays, while he watches and improves it.

- **Home**: 🎮 **Make a game**, ✨ **Learn the magic**, 🤖 **Robot Lab**, the **My games** shelf, the gear, and the mini Triforce of the shared Family Wallet (plus a "Save for this" bar and his equipped cosmetics).
- **Make a game** follows the **Engineering Design Process** used in elementary STEM and robotics classes (EiE, LEGO Education, FIRST LEGO League Explore): **Ask** (his idea: type it, say it, or pick one of 6 picture cards) → **Imagine** (hero, world) → **Plan** (goal, challenge, losing, controls, extras, and "How will we know it works?" checks) → **Create** (the song as colored lines, then the build, with one-line tips about what the AI is doing) → **Test** (**Watch the demo**: a demo bot plays HIS game, meets the enemy, wins and shows a short lose replay, while the checks tick; a failing check glows with "🔧 Fix it") → **Improve** (Make it better: one box plus 4 chips, Undo). A 6-step ring shows where he is, with one engineer's tip per step.
  - With an AI key, the newest strong model writes one complete game (auto-checked, one fix, otherwise a practice build); without one, a polished practice build in one of 6 genres uses every answer.
  - **My games**: Watch demo, Improve it, Remix. Sending a game to a phone (QR) is in the Parent corner.
- **Learn the magic**: 10 lessons aligned with **CSTA 1B (grades 3–5)** and **Code.org CS Fundamentals**: algorithms and sequencing, clear instructions for the AI, events, debugging with Undo, variables, conditionals, loops, functions ("spells"), debugging an error (Dark Link), and decomposition (which opens Make a game). Each lesson uses **PRIMM** (Predict → Run → Investigate → Modify → Make), starts with an optional 1-minute unplugged warm-up, and ends with a chest and a one-tap reflection.
- **Robot Lab**: vibe-coding robotics in the style of Bee-Bot, Ozobot, Sphero and LEGO SPIKE classes. A Hyrule-style robot with bump, color/line and light sensors; 10 missions (drive forward, follow a path, square, maze, line following, gems, lava, patrol, dance with spells, rescue). He writes the robot's song in plain words; a parser (or, with the key, the AI as strictly validated JSON) turns it into readable blocks; the robot runs and he debugs.
- **Family Wallet** (`family-wallet.js`, shared unchanged with Math Arena and Language Quest): Code Quest earns **Power** shards (lessons, missions and builds: +2; Dark Link: +3; fixing a failing check: +1; every Gold Skulltula: +1; active learning time) and shared rupees (+1 per passed check or correct prediction, +10 per unit, +25 per boss). A reward costs a full Triforce and a grown-up approves it with the PIN. The Hyrule Market sells cosmetics and **maker packs**, which appear at once as choices in Make a game and as Robot Lab looks.
- **Robot Trials · mBot2** (Home → "Robot Trials · mBot2"; a lazy chunk `trials.js`, loaded only when he opens it): a robot-contest track for the skills of WRO RoboMission Elementary and RoboCup Junior Rescue Line Entry. He learns in a 2D simulator first, then on his own Makeblock mBot2.
  - **His code, two views of one program:** tap-to-build blocks in mBlock 5 style (mBot2 Chassis, Quad RGB, Sensing, Control, Operators, Variables, My Blocks), with "Show me in Python", or a Python editor (line numbers, Tab = 4 spaces, kid-friendly errors that name the line). One safe tree-walking interpreter (no eval) runs both, step by step on the simulator clock, with a loop guard and a 2-minute limit.
  - **Real API:** the robot API is mBlock's documented Python API for CyberPi / mBot2 / mBuild. The whole mapping is one table, `src/trials/api.js`, so his code runs unchanged on the robot (sources below).
  - **Simulator:** top-down, with mBot2 geometry (wheel ≈ 64 mm until he measures his, 1° encoders, ±200 RPM, acceleration lag). There are two worlds: Perfect, and Real (wheel slip, motor mismatch, gyro drift, sensor noise, room light); Real is the default after the driving unit. Sensors: the Quad RGB (4 probes with calibration), Ultrasonic 2 (3–300 cm), the gyro, encoders, buttons A/B and the console. The mats are original WRO-style and RCJ-style designs (no official graphics). Watch mode shows the path trace, live readouts, an offset chart, 1×/2× speed and the running line.
  - **Six units** use the graduation engine (quick check → learn → try with me → missions → final check ≥ 80 % with no hints → Graduated 🎓 → memory checks):
    1. precise driving;
    2. sensors;
    3. line following;
    4. code structure;
    5. testing & debugging (with "Run it 10 times");
    6. strategy & explaining ("Explain to the judge" and a build checklist).
  - **Contest Day** has WRO-style L1–L3 and Rescue-Line-style L1–L3, each with random object positions, a surprise-rule card, 15 minutes to adapt and 3 attempts (the best counts). Each score band pays once.
  - **No farming:** missions, units, real runs and score bands each pay once (`earnOnce`); hints or the coach make a try practice; a graduated mission is locked (a grown-up can open a PIN review that pays nothing).
  - **Real robot bridge:** the Parent corner (Robot contests tab) has the switch "The mBot2 has arrived". It unlocks:
    - the **Robot check** lesson (together: charge, mBlock, USB-C, choose CyberPi + the mBot2 extensions, firmware, his 3-line test, Quad RGB calibration, measure one wheel turn, check the sensors, Bluetooth/Wi-Fi off). His numbers feed the simulator.
    - **Try it on your mBot2** on every mission: his own code; a grown-up confirms the report with the PIN and the "real run" treasure pays once.
  - **Printable mat:** letter-size tiles at true scale with a 10 cm check line (the pocket loop is 12 pages), plus a poster-board plan.
  - **AI coach** (only with the family key): coach-only prompt, at most one line of code. Without a key there is a 3-step hint ladder.
  - **Data:** `codeQuest.robot.v1` syncs as a family progress key (newest 3 programs per mission, under 100 KB after 6 months; calibration included).
- **No farming** (the family rule: treasure only for true learning; `family-wallet.js` 1.2 `earnOnce` / `rupeesOnce`): a Learn lesson, robot mission or classic lesson pays **once**, when he first passes it with good grades (80% or more, no hints). Then it shows **Graduated 🎓** and is locked in the path. A grown-up can unlock a review with the PIN, and a review pays nothing (its minutes count as repeat minutes). A pass with a hint or a lower grade is practice (marked ↻): no treasure, and it stays open to try again. A NEW game design pays once when 80% of its checks pass, the same design again pays nothing (the name and hero don't make a new design), and AI builds follow the same rule. A right answer pays 1 rupee once per question. At most 6 new-skill shards a day (the Hub can change it); the rest is banked for later days. Kid words: "New skills = treasure. Repeats = practice."
- **Family Sync** (`family-sync.js` 1.1.0, shared unchanged with the other family apps; opt-in; several kid laptops): the grown-up sets things up once in the Family Hub on his own laptop, and this laptop connects once (the family link, or the 6-character code in Parent corner › Family sync). Then the family PIN replaces the local PIN, and the rewards, the look and the AI key (encrypted in transit, decrypted into the same `familyApps.anthropicKey.v1`) come from the Hub and are read-only here. His progress (`codeQuest.progress.v1`, `.settings.v1`, `.secrets.v1`), a small list of his games (`codeQuest.games.v1`: the newest 40 designs, so practice games rebuild exactly on a new laptop; AI-built HTML stays local) and a weekly summary (`familyApps.summary.code.v1`: lessons, games built, robot missions) reach the grown-up's dashboard. Projects stay in IndexedDB on this laptop. The Parent corner header shows a tiny "☁ synced" dot ("sync paused" if a save ever got too big to sync; the app keeps working). **Not connected = exactly as before**: no network, no new keys.
- **Secret Treasures**: 19 hidden Gold Skulltulas (golden beetles in the Starlit Grove look); the House of Skulltula is the wallet's Secrets tab.
- **More lessons (classic)**: one small link at the end of the Learn path opens the original 52 lessons, Navi's Practice (217 questions), the Workshop with 12 templates (demo only), the classic gallery and the Fairy Ocarina.
- **Parent corner** (gear → For grown-ups, PIN): games he designed (with **Send to phone**), his ideas and change requests, Learn progress, the Family Wallet panel (settings, costs, ledger, weekly report, tickets), AI key setup, models, usage and the family-wide daily cap, backup and restore, settings.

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
node tests/secrets.mjs  # Secret Treasures: every secret once from its trigger, +1 Power shard each
node tests/wallet.mjs   # Family Wallet integration: earning, migration, Treasure Wallet, Market, maker packs, PIN, parent panel
node tests/robot.mjs    # Robot Lab: all 10 missions via the parser and via the mocked AI
node tests/demo.mjs     # the demo bot reaches win and lose in all 6 genres; real input is ignored
node tests/offline.mjs  # offline after one visit; updates always show when online
node tests/sync.mjs     # Family Sync end-to-end with the real backend (tests/family-sync: Code.gs on the mock server), two profiles
node tests/sizes.mjs    # key sizes after ~6 months of heavy use stay under 200 KB
node tests/trials.mjs        # Robot Trials e2e at both sizes: blocks + Python paths, graduation, review, print view, Parent card, Robot check, real run, Contest Day, coach
node tests/trials-sync.mjs   # Robot Trials across two laptops through the family mock: progress, calibration, pays once (also offline)
node tests/trials/interp.test.mjs; node tests/trials/sim.test.mjs; node tests/trials/missions.test.mjs; node tests/trials/refs.test.mjs; node tests/trials/content.test.mjs; node tests/trials/api.test.mjs
node tests/nofarm.mjs   # no farming: first pass pays once, repeats 0, the lock and the PIN review, new designs, once across two laptops
(cd tests/family-sync && node tests/unit.mjs && node tests/wallet12.mjs)   # the shared modules' own tests
(cd tests/fw-module && node family-wallet.test.cjs)   # the shared module's own unit tests
node tests/e2e.mjs      # classic lessons, security probes, offline, opaque-origin and viewer checks, with a local mock Anthropic server
```
The tests use `@sparticuz/chromium` (a portable headless Chromium); any Playwright-compatible Chromium works too.

## Credits
Art, music, sound effects and the ocarina come from the family "Hyrule kit" (original tunes; no Nintendo melodies). Fonts: Cinzel Decorative, Cinzel and Nunito, SIL Open Font License (see `kit/fonts/OFL-licenses.txt`).


## Robot Trials: mBot2 API sources (verified) and "check on the real robot"
Every name in `src/trials/api.js` was checked against Makeblock's official public documentation:
- CyberPi Python API (gyro `get_rotation` / `reset_rotation`, `controller.is_press`, `console.print/println`, `timer.get/reset`, `led.on`, `stop_all`, `@event.start`, `@event.is_press`): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api
- mBot2 chassis through CyberPi (`cyberpi.mbot2.forward/backward/turn_left/turn_right/straight/turn/drive_speed/drive_power/EM_stop/EM_get_angle/EM_reset_angle`): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api-shields
- mBuild through CyberPi (`cyberpi.quad_rgb_sensor.get_offset_track/is_line/is_background/is_color/get_gray/get_color_sta`, `cyberpi.ultrasonic2.get`): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api-mbuild
- Quad RGB sensor (probes L2 L1 R1 R2, button calibration): https://support.makeblock.com/hc/en-us/articles/12545566572695-About-Quad-RGB-Sensor
- Encoder motor (1° detection): https://support.makeblock.com/hc/en-us/articles/12544873173783-About-180-Optical-Encoder-Motor ; size: https://www.makeblock.com/products/buy-mbot2 , https://education.makeblock.com/mbot2/
- Setup (choose CyberPi, add the mBot2 extensions, firmware, Upload mode): https://support.makeblock.com/hc/en-us/articles/13068969262359-Program-CyberPi-with-mBlock-5 , https://support.makeblock.com/hc/en-us/articles/15811949853335-1-How-to-Connect-CyberPi-to-mBlock-5 , https://support.makeblock.com/hc/en-us/articles/15810997673495-7-How-to-Update-CyberPi-Firmware , https://mblock.cc/pages/downloads
- Contest rules: https://wro-association.org/wp-content/uploads/WRO-2026-RoboMission-General-Rules.pdf , https://www.uselyouthrobotics.com/about-wro-2026 , https://junior.robocup.org/wp-content/uploads/2026/05/RCJRescueLineEntry2026-draft1.pdf , https://robocupjunior.us/

Check on the real robot (accepted by the simulator, kept out of lessons, or flagged in them):
- the `import mbot2, mbuild` module form mBlock's code view may show (the docs use `cyberpi.mbot2…` or `from cyberpi import *`); `mbot2.stop()` (use `EM_stop("all")`); `get_line_sta` (bit order, 1 = background); `get_yaw` sign;
- whether timed moves, `straight` and `turn` wait until done (only `EM_turn` is documented as waiting; the blocks say "until done");
- the sign of `get_rotation("z")` on a left turn; forward = (+v, −v) for `drive_speed` / `drive_power` (mirrored motors);
- the wheel diameter (≈ 64 mm, not published: measure), wheel spacing, sensor positions; ultrasonic minimum (3 vs 5 cm) and close-range readings;
- Quad RGB calibration from Python (the documented way is the sensor button); how to switch off CyberPi's Bluetooth/Wi-Fi; whether RoboCup Junior allows the Quad RGB line sensor;
- block wording and colours: Makeblock documents only a few block texts ("when button ( ) pressed", "moves forward ( ) cm until done", "moves forward at ( ) RPM"); the rest and the category colours are close approximations.
