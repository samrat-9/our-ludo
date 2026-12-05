&lt;div align=&quot;center&quot;&gt;
  &lt;img src=&quot;assets/banner.png&quot; alt=&quot;Our Ludo — Realtime Multiplayer Ludo&quot; width=&quot;100%&quot; /&gt;
  &lt;img src=&quot;icons/icon-192.png&quot; alt=&quot;Our Ludo Icon&quot; width=&quot;76&quot; height=&quot;76&quot; /&gt;
  &lt;h1&gt;Our Ludo&lt;/h1&gt;
  &lt;p&gt;&lt;strong&gt;Fast, polished, realtime multiplayer Ludo PWA — built for phones and desktop.&lt;/strong&gt;&lt;/p&gt;

  &lt;p&gt;
    &lt;a href=&quot;https://ourludo0.netlify.app/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Play%20Live-ourludo0.netlify.app-0f3d3b?style=for-the-badge&amp;logo=netlify&amp;logoColor=white&quot; alt=&quot;Play Live&quot; /&gt;&lt;/a&gt;
    &lt;a href=&quot;https://ourludo0.netlify.app/&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&amp;logo=pwa&amp;logoColor=white&quot; alt=&quot;PWA Ready&quot; /&gt;&lt;/a&gt;
    &lt;a href=&quot;#firebase-setup&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/Backend-Firebase%20RTDB-FFCA28?style=for-the-badge&amp;logo=firebase&amp;logoColor=black&quot; alt=&quot;Firebase RTDB&quot; /&gt;&lt;/a&gt;
    &lt;a href=&quot;https://www.google.com/search?q=LICENSE&quot;&gt;&lt;img src=&quot;https://img.shields.io/badge/License-MIT-2ec27e?style=for-the-badge&quot; alt=&quot;License: MIT&quot; /&gt;&lt;/a&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;a href=&quot;https://ourludo0.netlify.app/&quot;&gt;&lt;strong&gt;Play Now&lt;/strong&gt;&lt;/a&gt; ·
    &lt;a href=&quot;#how-everything-works&quot;&gt;&lt;strong&gt;How It Works&lt;/strong&gt;&lt;/a&gt; ·
    &lt;a href=&quot;#game-modes&quot;&gt;&lt;strong&gt;Game Modes&lt;/strong&gt;&lt;/a&gt; ·
    &lt;a href=&quot;#ui--mobile-experience&quot;&gt;&lt;strong&gt;UI &amp;amp; Mobile&lt;/strong&gt;&lt;/a&gt; ·
    &lt;a href=&quot;#progression--social&quot;&gt;&lt;strong&gt;Progression &amp;amp; Social&lt;/strong&gt;&lt;/a&gt; ·
    &lt;a href=&quot;#deploy-your-own&quot;&gt;&lt;strong&gt;Deploy&lt;/strong&gt;&lt;/a&gt;
  &lt;/p&gt;
&lt;/div&gt;

---

## Play Live

Launch directly in any modern browser or install as a standalone app on iOS, Android, or Desktop:

> **Live Website:** **[https://ourludo0.netlify.app/](https://ourludo0.netlify.app/)**

No setup is required to try it out — play **vs Bots** or **Pass & Play** offline right away, or open two browser tabs in Demo Mode to test multiplayer locally.

---

## How Everything Works

### 1. Starting a Match (Step by Step)

1. **Choose How to Play**
   - **Create Room** — Generates a 5-character room code (`ALPHA` charset, excluding `0` for online rooms), sets your rule preset (`classic`, `quick`, `rush`, or `team`), seats `2–4` players, and opens a shareable lobby.
   - **Join / Watch Room** — Enter a friend's room code or tap a live room invite. Players join via an atomic Firebase `runTransaction` so two players can never claim the same seat. Spectators can watch live matches when **Allow Spectators** is enabled (up to 30 spectators per room).
   - **Ranked Matchmaking (`r2` / `r4`)** — Enters the `matchmaking/r2` or `matchmaking/r4` queue with your current Elo rating. The search window starts tight (`±150 Elo`) and expands automatically until a balanced group is locked and moved into a ranked room.
   - **vs Bots & Pass & Play** — Creates an instant local match (`0xxxx` room code) with **Easy**, **Medium**, or **Hard** AI opponents, or shared-device turn-taking for 2–4 local players.

2. **Lobby Setup**
   - Pick your preferred **House Color** (swaps cleanly with other seats inside `rooms/$code/players`).
   - Host can **add/remove bots**, **toggle spectators**, **kick** disruptive players/spectators, or **invite online friends** with one tap.
   - When 2+ players are seated, the host taps **Start Game** to initialize the turn order and board state.

---

### 2. Core Gameplay & Turn Rules

1. **Leaving Yard** — Roll a **6** to move a token from your home yard onto your starting square (in **Quick** and **Rush**, 1 or 2 tokens start already on the board).
2. **Moving & Safe Squares** — Tokens travel clockwise around the 52-tile main track before entering their colored 5-tile home stretch (`51–55`) and finishing at center home (`56`). Starred safe tiles protect tokens from captures.
3. **Captures & Bonus Rolls** — Landing on an opponent's non-safe token sends it back to their yard and grants you a **bonus roll**. Rolling a **6** or reaching home (`56`) also grants a bonus roll.
4. **Three-Sixes Rule** — Rolling **three 6s in a row** forfeits the turn (`ev.k = 'triple'`).
5. **Exact Roll to Finish** — Entering center home requires an exact roll; if no legal move exists, the turn automatically advances (`ev.k = 'nomove'`).
6. **Winning** — First player to get all 4 tokens to `56` wins. In **Team 2v2**, opposite seats (`0 & 2` vs `1 & 3`) team up—once your own 4 tokens are home, your rolls help move your teammate's pieces until both finish.

---

### 3. Realtime Sync & Anti-Conflict Engine

| Layer | How It Works |
| :--- | :--- |
| **Atomic Turns** | Every roll, move, timeout skip, and bot turn runs inside `runTransaction(rooms/$code/game)` checking `x.n === n0` so stale or offline taps are safely dropped. |
| **Presence (`onDisconnect`)** | Reconnecting re-arms `onDisconnect` handlers on `profiles/$uid/online`, `profiles/$uid/room`, `rooms/$code/players/$uid/online`, and `matchmaking` entries. |
| **Server Clock Offset** | `.info/serverTimeOffset` keeps timers, turn clocks, reaction cooldowns, and synced music drift within sub-second accuracy across devices. |
| **Hardened Rules** | `rules.json` enforces auth ownership, room host/player permissions, DM mutual-friend checks, reaction cooldowns, XP caps, and server-side Elo protection. |

---

## Game Modes

| Mode | Players | Starting Tokens Out | Win Condition | Best For |
| :--- | :---: | :---: | :--- | :--- |
| **Classic** | 2–4 | 0 | Move all 4 tokens home | Traditional Ludo strategy |
| **Quick** | 2–4 | 1 | Move all 4 tokens home | Faster openings |
| **Rush** | 2–4 | 2 | Move all 4 tokens home | High-action, short matches |
| **Team 2v2** | 4 (2v2) | 0 | Both teammates finish all tokens | Co-op partner play |

---

## UI & Mobile Experience

- **Responsive Board & Controls** — Edge-to-edge mobile layout with `viewport-fit=cover`, safe-area padding, and optional **board auto-rotation** so your home yard always sits at the bottom.
- **Swipe-Down Bottom Sheets** — Drawers and modals on phones support smooth drag-to-dismiss gestures.
- **Shake to Roll** — Optional `devicemotion` sensor support lets mobile players physically shake their phone to roll the dice.
- **Themes & Skins** — Adaptive **Light / Dark / Auto** UI mode plus unlockable **board themes**, **piece skins**, **dice styles**, **avatar frames**, **profile banners**, and **titles** synced across devices via `users/$uid/prefs`.
- **Installable PWA & Offline Cache** — `manifest.webmanifest` (with `any`, `maskable`, and `SVG` icons plus app shortcuts) and `sw.js` cache core assets for fast repeat launches.

---

## Progression & Social

- **XP, Levels & Challenges** — Earn XP from matches, captures, home finishes, **Daily Streaks**, and **Weekly Challenges** (bot games award 25% XP, capped at 100 XP/day).
- **Ranked Elo & Seasons** — Separate ranked Elo rating (`stats/$uid/elo`), seasonal reward tracks (`ss`), and **All-Time / Elo / Weekly / Monthly / Friends** leaderboards.
- **Achievements & Pins** — Unlock achievements (`ach`) and pin up to **4** badges (`pins`) on your public profile card.
- **Friends, DMs & Room Hangouts** — Send friend requests, assign relationship tags (**Buddy**, **Lover**, **Family**), chat in realtime DMs with **typing indicators** and **read receipts**, send in-match **chat** & **animated reactions**, and listen to **synced room music** together.

---

## Project Structure

```text
our-ludo/
├── index.html               # Complete game client (UI, engine, audio/synth, Firebase sync)
├── manifest.webmanifest     # PWA manifest (any + maskable + svg icons & shortcuts)
├── sw.js                    # Service Worker for offline caching & fast loads
├── rules.json               # Firebase Realtime Database security & validation rules
├── netlify.toml             # Netlify hosting headers & cache configuration
├── icons/                   # App icons (32, 64, 180, 192, 512, maskable, SVG)
├── assets/
│   └── banner.png           # Repository & Open Graph hero banner
├── .gitignore
├── LICENSE
└── README.md
```

---

## Deploy Your Own

### 1. Netlify Hosting

1. Push this repository to GitHub.
2. Connect the repository in [Netlify](https://app.netlify.com/) with **no build command** and publish directory `.`.
3. `netlify.toml` automatically configures `no-cache` on `sw.js`, `application/manifest+json` on `manifest.webmanifest`, immutable caching for `icons/` & `assets/`, and security headers.

### 2. Firebase Setup

1. Create a Firebase project and enable **Authentication** and **Realtime Database**.
2. Replace the `firebaseConfig` object in `index.html` with your project's web app credentials.
3. Deploy `rules.json` to your Realtime Database:

```bash
firebase deploy --only database
```

Or paste the contents of `rules.json` directly into **Firebase Console → Realtime Database → Rules**.

---

## License

Released under the [MIT License](https://www.google.com/search?q=LICENSE).
