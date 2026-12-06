# Code Quest

A learning web app that teaches **vibe coding** (building software by describing it to an AI) and **making video games**, with a Zelda: Ocarina of Time remake look. Navi the fairy teaches. Link is the hero. Writing a prompt is "playing a song" for the AI.

> Fan art inspired by The Legend of Zelda: Ocarina of Time. Not affiliated with or endorsed by Nintendo.

## Grown-up player (v3.7)
A grown-up can play every part of Code Quest as their own run, completely apart from his (family modules `family-wallet.js`
1.4.1 + `family-sync.js` 1.3.3, both shipped byte-identical).
- **Who's playing?** sits at the top of the Parent corner. On his laptop, switching to the Grown-up needs the family PIN (or the
  app's own parent PIN when no family PIN is set); back to him is one tap, and after 30 idle minutes his laptop goes back to him
  by itself. The PIN typed to open the Parent corner counts for the switch for 2 minutes (held in memory only, never
  stored), so it is asked once; after that the module's PIN sheet asks again. While the Grown-up plays, the top bar shows "👤 Grown-up" and the Grown-up's own minutes.
- On a grown-up device (Family Sync role grownup) the app opens as the Grown-up; his run can be viewed there, read-only
  ("Viewing …'s run · view only"; nothing is saved).
- The Grown-up's progress is saved on this device only, in "@gp" copies: `codeQuest.progress.v1`, `.settings.v1`,
  `.secrets.v1`, `.schema`, `.games.v1`, `.robot.v1`, `.draft.v2`, `.robotCode.v1`, `.robotPrograms.v1` (sessionStorage
  `cq.programFrom`, `cq.lesson10`; IndexedDB `codeQuest.db@gp`). His keys are never renamed, migrated or written by the
  Grown-up. Shared and unchanged: the parent PIN, the robot pairing and AI budget keys, every `familyApps.*` key; the look,
  the AI switch, its daily cap and models stay family-wide (read from his settings).
- Grown-up play earns no shards, rupees or tokens (a plain "Nice!"), never counts toward his minutes, tokens, graduation,
  Secret Treasures, Market or the Hub's weekly summary, and has its own stats (minutes, lessons done, how much it learned).
- The Grown-up starts with a placement choice (from the beginning, skip to the middle or advanced lessons, or Robot Trials);
  every lesson, mission, robot unit, Contest Day and the classic trail stay open, and graduated lessons replay without a PIN.
- All app storage goes through one wrapper, `src/player.js` (built on `FamilyWallet.player`); the screens are in `src/v2/who.js`.

## What's inside (v3: build, don't just play)
Every kid screen asks one question or offers one action, with at most 4 big controls (plus Back, a small gear and the wallet counter), at most 2 short sentences, text of 20px or more, 48px touch targets and bright backgrounds. **There is no free play:** every game in the kid flow runs as a demo that a robot plays, while he watches and improves it.

- **Family UI rules (v3.6, the same in all 4 family apps):** one main button per screen; at most 5 tappable things besides the top bar (a uniform list counts as one; the two "workbench" screens Claude operates, a robot project and Program my robot, keep 6–8 controls in numbered steps with one main button); instruction lines of at most 12 words; body text 20px or more; buttons 48px or more; icons + words. The same top bar everywhere: **← Back · title · ⏱ Today chip · wallet · ⚙ grown-ups**. Nothing was deleted: every feature is at most 2 taps from Home and every old #route still works (tests/reachable.mjs lists them all).
- **Home** (v3.6): one big **▶ Continue** (the game he is making → his next Learn lesson → Program my robot), three big doors — 🎮 **Make a game**, ✨ **Learn the magic**, 🤖 **Program my robot** — and **🗂️ More**. **More** is one list in 3 labelled groups: Games and treasures (My games, Secret Treasures, Treasure wallet and Market), Robots (Robot Trials projects, Robot lessons, Kit booklets, Contest Day, Robot check, Print a practice mat, Robot Lab) and More learning (classic lessons, Fairy Ocarina, phone/tablet help). **My games** has its own screen (the secret chest is still at the end).
- **🤖 Program my robot** (v3.6, #/trials/program; a door on Home and a tab in Robot Trials): he types any idea ("What should your robot do?") or taps one of **12 proven ideas**, copies ONE prompt into Claude (≤1,400 characters, goal first), and Claude does the whole job on the page: reads the Robot commands, writes the program, fixes what the self-updating **Check** line reports (Wi-Fi/socket/files/recording, the import line, unknown commands, a start event), tries it with **🧪 Try in simulator** (right on the page: a proven card's own mat and check, or a mat that fits the sensors used), has him send it, fixes it up to 3 times, then he clicks **✅ It worked!** (grown-up PIN: one treasure per program — the same program with other numbers counts once — at most 3 a day) and **💾 Save program**. **My robot programs** keeps the name, idea, date and ✅ with Resend / Edit / Copy prompt again; the code stays on this laptop (`codeQuest.robotPrograms.v1`), the synced progress keeps only names, "worked" and dates. Every proven card's reference program passes its check in the simulator on 3 seeds (tests/trials/proven.test.mjs, tests/program-robot.mjs); cards marked "🤖 real robot" also need a real-robot check (light, sound, gyro or colour readings).
- **Learning time → tokens** (family-wallet 1.3): one tracker per page counts minutes only on learning screens (lessons, making and playing his games, Robot Lab puzzles, simulator missions, robot projects, Program my robot), only while the tab is visible and focused and he used it in the last 60 s; real input inside his game frames counts, a demo bot's does not. The ⏱ Today chip in the top bar shows minutes and tokens and opens "My time today".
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
  - **Robot Trials made simple** (v3.5, the default screen): pick one of 12 projects (Say hello, Drive & turn, Walking Ruler, Obstacle Dodger, Shy, Timid, Stubborn, Color Detective, Line Follower, Fast Line Follower, Contest move, My own idea) → "🤖 Copy prompt for Claude" (paste it into the Claude side panel in Chrome) → Claude writes the program into the plain "Robot program" box (`#robot-code`) → "▶ Send to robot" uploads it over USB → "Did it work?" (a PIN-confirmed real run pays once) → "Your turn" (one change he makes himself, PIN, pays once). The page carries a "Robot commands" card (the verified mBlock-form list Claude must use), "Robot says" (text from the robot), "🧪 Try it in the simulator" (the sim, not graded) and "What does each line do?". Every v3.4 screen stays one tap away under "🎓 Classic Robot Trials (simulator & lessons)".
  - **Robot Link** (`src/trials/robotlink.js`, the only file with protocol details): a transport-agnostic core (framing, parser, upload with ACKs, reboot detection, states, logs) over two transports. **Bluetooth is the default** (Web Bluetooth to CyberPi's built-in BLE, the same path as mBlock web's Bluetooth button): a grown-up switches the robot on, presses "Connect robot", picks the robot in Chrome's list and presses Pair, once; afterwards Code Quest reconnects silently on page load where Chrome allows it, else one "Reconnect robot" click. **The USB cable is the fallback** ("Use the cable instead"): Chrome's Web Serial straight to the robot's CH340 USB chip (vendor 0x1A86, product 0x7523, 115200 8N1), auto-reconnect on page load (`getPorts()`) and when the cable is plugged back in. No mBlock, no mLink, no installs. The choice is remembered on this laptop (`codeQuest.robotLink.v1`, local only). Upload = mBlock's own sequence (verified byte-for-byte against a capture and on the real robot): a reset frame and two config scripts, the file header for `/flash/_xx_CodeQuest.py` (then WAIT for its ACK: the robot needs ~1.6 s to open the file), 80-byte data frames with at most 4 un-acknowledged in flight (the robot buffers only ~9 frames), all ACKs, then the reset + config scripts again; the robot reboots into the program ("PYB: fast reboot"). Stop = a motor-stop script, then a tiny stop program (or press HOME / flip the power switch). Needs desktop Chrome or Edge on https (GitHub Pages is fine); inside the artifact viewer the screens run in a clearly labelled demo mode. On `localhost` only, the raw serial log is also POSTed to `/log` for hardware tests.
  - **Robot check** (v3.5.1, Bluetooth-first, Code Quest itself; no mBlock, no cable): 6 big screens, one action each — Charge it (the cable is only for charging), Switch it on, Grown-up once: connect (the only grown-up step), Hello test (one button sends the Hello program, "Did the robot say hello?"), Calibrate (double-press, sway, check), Measure (Code Quest shows the sensor numbers on the robot's screen; wheel turn and black/white inputs). The v3.4 mBlock + USB walkthrough stays behind one small "Advanced: use the cable / mBlock instead" link. The Parent corner's "Start the Robot check (Bluetooth)" opens it in one tap; the classic "Try it on your mBot2" sends the program the same way.
  - **Robot limits found on the real robot** (v3.5.1): Wi-Fi/internet/cloud/socket calls hang the robot (inside an uploaded program they caused a reboot loop), sound recording did not start, and it cannot speak typed words (only built-in clips such as `cyberpi.audio.play("hello")`; messages go on its screen). Code Quest refuses to send such lines (with the line number) and the prompts for Claude say never to use them.
  - **Kit booklets** (v3.4): a row after unit 2 with missions that follow the projects in the 5 printed booklets of the mBot2 kit (original words; each shows which booklet it follows):
    - "Read Me First!": a 2-minute "Meet mBlock" card set;
    - "What Is an Ultrasonic Sensor": Obstacle Dodger and Walking Ruler (after unit 2);
    - "Surprising Variety of Sensors in mBot2": Shy Robot (cover the light sensor), Timid Robot (loudness slider / clap) and Stubborn Robot (pick it up and turn it) (after unit 1);
    - "mBot2 Shines in Line Following!": Color Detective, Simple Line Follower (L1,R1 status) and Faster on the Line (base_power, kp, with a tuning card) (after unit 3);
    - "DIY Touchscreen Gamepad!": an on-screen gamepad broadcasts Forward/Backward/Left/Right/Stop to "when I receive" scripts (after unit 1; the booklet uses the phone app over Bluetooth in Live mode, but contest practice stays USB-only).
    Each runs in the simulator with a "Try it on your mBot2" step, pays once, locks when graduated and gets memory checks.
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
- Projects, versions and the report: IndexedDB `codeQuest.db`. Settings and progress: localStorage keys starting with `codeQuest.` (with a schema version and migrations). The Grown-up player keeps its own "@gp" copies on this device (see above); `src/player.js` is the only place that touches storage.
- The single-file preview inlines minified copies of the two shared family modules (each with a banner naming the exact dist sha256) so it stays under 1,600,000 characters; the dist ships `family-wallet.js` and `family-sync.js` byte-identical.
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
bash tests/run-all.sh   # every suite below in order, one line each
node tests/grownup.mjs  # Grown-up player at both sizes: his keys/wallet/minutes/tokens byte-identical, switching, PIN gate, grown-up device view-only, sync never sends @gp keys, the 30-minute guard
CQ_BEFORE=<v3.6 dist> node tests/shots-gp.mjs   # before/after gallery of the Grown-up player at 1440 and 390 (uses the grownup suite's shots)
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


## Robot Trials: mBot2 API sources and "check on the real robot"
**Default Python form = what mBlock itself shows** (confirmed on a real mBot2 with mBlock web at https://ide.mblock.cc, Chrome Serial, Upload mode, firmware 44.01.016: the official example "(EN) Kp line follow" and a sensor-dashboard upload):
`import event, time, cyberpi, mbot2, mbuild` · `@event.is_press('a')` (also 'b', 'middle') · `cyberpi.stop_other()` · `mbot2.drive_power(left, right)` · `mbuild.quad_rgb_sensor.get_offset_track(1)` · `mbuild.quad_rgb_sensor.get_gray("L1", 1)` · `mbuild.ultrasonic2.get(1)` · `cyberpi.get_rotation("z")` · `cyberpi.reset_rotation("all")` · `cyberpi.console.println(...)` · `time.sleep(...)`.
The documented `cyberpi.mbot2.*` / `cyberpi.quad_rgb_sensor.*` / `cyberpi.ultrasonic2.*` forms (and bare names after `from cyberpi import *`) stay accepted by the simulator.

The Python mBlock's own preview writes for the booklet blocks (read in mBlock web, Upload mode, with the official extensions, Nov 28): "sets color detection mode to (Color enhanced)" = `mbuild.quad_rgb_sensor.color_mode("enhance")`; "(L1,R1)'s (line) in status ((3) 11)?" = `mbuild.quad_rgb_sensor.get_line_sta("middle", 1) == 3` (2 = 10, 1 = 01, 0 = 00); "performs calibration" = `mbuild.quad_rgb_sensor.adjust(1)`; "out of range?" = `(mbuild.ultrasonic2.get(1) >= 300)`; "(rotate clockwise) angle (°)" = `-cyberpi.get_yaw()` (yaw is counter-clockwise positive); "turns left 90° until done" = `mbot2.turn(-90)` (positive = clockwise); "stop encoder motor (all)" = `mbot2.EM_stop("ALL")`; `@event.receive("Forward")`, `cyberpi.broadcast("Forward")`, `@event.is_press('middle')`, `cyberpi.get_bri()`, `cyberpi.get_loudness("maximum")` (both 0–100). Our blocks print exactly these lines.

Sources for every name in `src/trials/api.js`:
- CyberPi Python API (gyro, buttons, console, display, timer, LEDs, stop_all / stop_other / stop_this, events): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api
- mBot2 chassis (`forward/backward/turn_left/turn_right/straight/turn/drive_speed/drive_power/EM_stop/EM_get_angle/EM_reset_angle`): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api-shields
- mBuild (`quad_rgb_sensor.get_offset_track/is_line/is_background/is_color/get_gray/get_color_sta`, `ultrasonic2.get`): https://www.yuque.com/makeblock-help-center-en/mcode/cyberpi-api-mbuild
- Makeblock's own CyberPi Python library (`cyberpi.get_bri()`, `cyberpi.get_loudness("maximum")`, `cyberpi.broadcast(message)`, `display.show_label`, `console.println`, `mbot2.EM_stop("all")`): https://pypi.org/project/makeblock/0.1.8/
- Quad RGB sensor (probes L2 L1 R1 R2, button calibration, the "sets color detection mode to" block with Standard / color enhanced): https://support.makeblock.com/hc/en-us/articles/12545566572695-About-Quad-RGB-Sensor , https://support.makeblock.com/hc/en-us/articles/24279693845527-Quad-RGB-Sensor
- Ultrasonic Sensor 2 (5–300 cm): https://support.makeblock.com/hc/en-us/articles/24278821629335-Ultrasonic-Sensor-2
- Encoder motor (1° detection): https://support.makeblock.com/hc/en-us/articles/12544873173783-About-180-Optical-Encoder-Motor ; size: https://www.makeblock.com/products/buy-mbot2 , https://education.makeblock.com/mbot2/
- Setup: mBlock web https://ide.mblock.cc (Devices → CyberPi → Serial; the three "By mBlock official" extensions mBot2 shield, Ultrasonic Sensor 2, Quad RGB Sensor (beta); Upload mode; Python → Upload Code); firmware: https://support.makeblock.com/hc/en-us/articles/15810997673495-7-How-to-Update-CyberPi-Firmware
- Contest rules: https://wro-association.org/wp-content/uploads/WRO-2026-RoboMission-General-Rules.pdf , https://www.uselyouthrobotics.com/about-wro-2026 , https://junior.robocup.org/wp-content/uploads/2026/05/RCJRescueLineEntry2026-draft1.pdf , https://robocupjunior.us/

Settled by the real robot and the kit's printed booklets (no longer flagged): mBlock's `import mbot2, mbuild` form; Ultrasonic Sensor 2 reads 5–300 cm (±5 %, 300 = nothing in range); Quad RGB deviation −100…100 (negative = drifted left, positive = drifted right); line-status blocks use 1 = line; calibration = double-press the sensor button, sway until the LEDs are solid (long-press = fill-light colour); mirrored wheels (forward = +left, −right; EM1 = left, EM2 = right); yaw is counter-clockwise positive and `mbot2.turn(+angle)` turns clockwise (mBlock's preview: "turns left 90°" = `mbot2.turn(-90)`, "(rotate clockwise) angle" = `-cyberpi.get_yaw()`); CyberPi A = square "return" key, B = triangle "confirm" key, HOME restarts CyberOS.

Still "check on the real robot" (accepted by the simulator; kept out of lessons, or flagged in them):
- the sign of `cyberpi.get_rotation("z")` (units 1–6 use it as counter-clockwise positive, like `get_yaw`); `mbot2.stop()` (lessons use `EM_stop`); `get_line_sta` for channels other than "middle";
- whether the Python calls `mbot2.straight` / `mbot2.turn` and `forward(speed, t)` wait until done (the "… until done" blocks do);
- the string mBlock writes for the "Standard" colour mode;
- the wheel diameter (≈ 64 mm, not published: measure it in the Robot check), wheel spacing, sensor positions; close-range ultrasonic readings;
- a Python call for Quad RGB calibration (none documented); how to switch off CyberPi's Bluetooth/Wi-Fi; whether RoboCup Junior allows the Quad RGB line sensor;
- block wording and colours: only a few block texts are documented; the rest and the category colours are close approximations.
