&lt;div align=&quot;center&quot;&gt;

&lt;h1&gt;
  &lt;img src=&quot;assets/our-ludo-hero.svg&quot; alt=&quot;Our Ludo — Roll together. Race home.&quot; width=&quot;100%&quot; /&gt;&lt;br /&gt;
  &lt;img src=&quot;icons/icon-192.png&quot; alt=&quot;&quot; width=&quot;64&quot; height=&quot;64&quot; align=&quot;absmiddle&quot; /&gt;&amp;nbsp;Our Ludo
&lt;/h1&gt;

**Roll together. Race home.**&lt;br /&gt;
A fast, polished, realtime multiplayer Ludo PWA, built for phones and desktop.

&lt;br /&gt;

[](https://ourludo0.netlify.app/)
[](https://ourludo0.netlify.app/)
[](#-deploy-your-own)
[License: MIT](https://www.google.com/search?q=LICENSE)

&lt;br /&gt;

| 🎲 **4** game modes | 👥 **2–4** players | 🏆 **11** Elo tiers | ⭐ **30** achievements | 📅 **28-day** seasons |
| :---: | :---: | :---: | :---: | :---: |

&lt;br /&gt;

[**Play Now**](https://ourludo0.netlify.app/) &nbsp;·&nbsp; [How to Play](#-how-to-play) &nbsp;·&nbsp; [Game Modes](#-game-modes) &nbsp;·&nbsp; [How It Works](#-how-everything-works-step-by-step) &nbsp;·&nbsp; [Deploy](#-deploy-your-own)

&lt;/div&gt;

---

## 📑 Contents

- [Play Live](#-play-live)
- [Features](#-features)
- [How to Play](#-how-to-play)
- [Game Modes](#-game-modes)
- [How Everything Works (Step by Step)](#-how-everything-works-step-by-step)
- [Progression & Rewards](#-progression--rewards)
- [Customize Your Game](#-customize-your-game)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Run Locally](#-run-locally)
- [Deploy Your Own](#-deploy-your-own)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## 🌐 Play Live

Open it in your browser, or install it as a standalone app on iOS, Android or desktop:

### 👉 **[ourludo0.netlify.app](https://ourludo0.netlify.app/)**

> [!TIP]
> **No account or backend needed to try it.** **Vs Computer** and **Pass & Play** work instantly, even offline. For online rooms without your own Firebase project, the app runs in **Demo mode**: open the page in a second tab and the two tabs play each other.

---

## ✨ Features

| | Feature | What you get |
| :---: | :--- | :--- |
| 🌍 | **Realtime online multiplayer** | Create or join 2–4 player rooms with a short shareable code, host controls, spectators and automatic reconnection. |
| 🎮 | **4 rulesets** | **Classic**, **Quick**, **Rush** and **Team 2v2**. See [Game Modes](#-game-modes). |
| 🏅 | **Ranked matchmaking** | 1v1 or 4-player free-for-all queues, Elo ratings, tiers from Iron to Mythic, and Ranked / Global / Weekly / Monthly leaderboards. |
| 🤖 | **Play vs computer** | Easy, Medium and Hard bots. Works offline. |
| 📱 | **Pass & Play** | 2–4 people on one device. No internet required. |
| 💬 | **Social hangout** | Friends list and requests, realtime direct messages with typing indicators and read receipts, lobby and in-game chat, animated reactions with custom packs, and synced room music. |
| 🎖️ | **Progression** | XP and levels, 30 achievements (some hidden), daily and weekly challenges, and a 28-day Season Pass with cosmetic rewards. |
| 🎨 | **Personalization** | Light / Dark / Auto UI, themes, house colours, avatar frames, profile photos, reaction packs, music playlists and graphics presets. |
| 📲 | **Installable PWA** | Home-screen app, offline asset caching through `sw.js`, swipe-down bottom sheets and touch-friendly controls. |
| ⚡ | **Zero-build architecture** | A single-page HTML/CSS/JS client with pre-generated icons and hardened Firebase Realtime Database rules. No bundler, no build step. |

---

## 📖 How to Play

The classic rules, exactly as the in-app **How to play** screen explains them:

1. **Roll a 6** to bring a piece out of your base.
2. **A 6, a capture, or reaching home** gives you a **bonus turn**.
3. **Three 6s in a row** and you lose the turn.
4. **★ squares and start squares are safe**, so pieces on them cannot be captured.
5. You need the **exact roll** to reach the centre.
6. **First to bring all 4 pieces home wins.**

### Controls

| Action | Touch | Keyboard |
| :--- | :--- | :--- |
| Roll the dice | Tap the dice | `Space` |
| Move a piece | Tap a glowing piece | `1` – `4` (piece number) |
| Skip the tapping | Turn on **Auto move** in the game menu | n/a |

> [!NOTE]
> When you pick a piece, a ring shows where it will land. A **crossed ring means a capture** and a **gold ring means home**.

**Auto move** has three settings: **Off**, **Only move** and **Autopilot**. **Game speed** can be set to **Relaxed**, **Normal** or **Fast**.

---

## 🎲 Game Modes

| Mode | Players | Pieces out at start | How a piece gets out | Win condition |
| :--- | :---: | :---: | :--- | :--- |
| **Classic** | 2–4 | 0 | Roll a **6** | Bring all **4** pieces home |
| **Quick** | 2–4 | 1 | Roll a **6** | Bring **2** pieces home |
| **Rush** | 2–4 | 2 | Roll a **1 or a 6** | Bring all **4** pieces home |
| **Team 2v2** | 4 (2 teams) | 0 | Roll a **6** | Team up with a partner and win together |

> [!IMPORTANT]
> **Ranked matches always use Classic rules with fair dice and no spectators**, so every rating change comes from the same ruleset.

---

## 🧭 How Everything Works (Step by Step)

### 1. Get in the game

1. Open **[ourludo0.netlify.app](https://ourludo0.netlify.app/)**. The app shows a short loading screen, then the home menu.
2. **Log in or sign up** with a username, email and password. You always log in with your **username**, and the email is shown on your profile.
3. You can keep **several saved accounts** on one device and switch between them from the login screen.
4. Prefer not to sign in? **Vs Computer** and **Pass & Play** need no account.
5. Want a home-screen app? Tap **Install app** in **Settings & Customize**.

### 2. Pick how you want to play

| Option | Best for | Needs internet? | Counts for XP / stats? |
| :--- | :--- | :---: | :---: |
| **Create room** | Playing with friends online | Yes | Yes |
| **Join / Ranked** | Joining a code, watching a game, or ranked queues | Yes | Yes |
| **Vs computer** | Practice or solo play | No | 25% XP only (see below) |
| **Pass & play** | Everyone on one device | No | No |

### 3. Host a room with friends

1. Tap **Create room**.
2. Choose **2, 3 or 4 players** and a **ruleset** (Classic, Quick, Rush or 2v2).
3. Decide whether to **Allow spectators**, then tap **Create room**.
4. In the **lobby**, share the **room code** (tap it to copy) or use **Share link** / **Copy invite link**. You can also invite friends straight from your friends list.
5. Pick your **house colour**. If a friend already has it, you swap.
6. Optionally **add a computer player** (Easy, Medium or Hard) to fill an empty seat.
7. Chat in the **lobby chat** while you wait.
8. When everyone is in, the **host taps Start match**. Everyone else sees *"Waiting for host to start…"*.

### 4. Join a room or watch a game

1. Tap **Join / Ranked** and enter the **room code**, then tap **Join room**.
2. Or choose **Watch a game instead** to spectate. Spectators can follow a game when the host allows it, and can switch **POV** between players.

### 5. Find a ranked match

```mermaid
flowchart LR
    A([Join / Ranked]) --> B{Pick a format}
    B -->|1v1 · fast| C[2-player queue]
    B -->|Free for all| D[4-player queue]
    C --> E[Search near your Elo]
    D --> E
    E --> F{Opponent found?}
    F -->|Not yet| G[Search range expands automatically]
    G --> E
    F -->|Yes| H([Match starts])
    H --> I[Win to climb Elo tiers]
```

1. Tap **Join / Ranked**, then **Find ranked match**.
2. Choose **1v1** (2 players, fast) or **4-Player** (free for all).
3. The timer starts and the queue pairs you with players **near your Elo**. It begins at about **±150 Elo** and **expands automatically** while you wait.
4. Cancel any time with **Cancel search**. You can also leave the screen, and a banner on the home menu shows you are still searching.
5. When a match is found, it starts straight away. Win to move up through the tiers.

### 6. Play your turn

```mermaid
flowchart LR
    A([Your turn]) --> B[Roll the dice]
    B --> C{Third 6 in a row?}
    C -->|Yes| N([Next player])
    C -->|No| D{Can any piece move?}
    D -->|No| N
    D -->|Yes| E[Pick a glowing piece]
    E --> F{Rolled a 6, captured, or reached home?}
    F -->|Yes| A
    F -->|No| N
```

1. A banner tells you whose turn it is, and your own turn is highlighted.
2. **Tap the dice** (or press `Space`) to roll.
3. Movable pieces **glow with a bobbing arrow**. Tap the one you want (or press `1`–`4`).
4. Land on an opponent outside a safe square to **capture** them and send them back to base.
5. Reach the centre with the **exact roll** to bring a piece home.
6. A 6, a capture or a piece reaching home earns a **bonus turn**.
7. Send **quick reactions** (emoji and short messages) from the reaction tray, or open chat from the bottom sheet.
8. The first player (or team) to meet the mode's win condition **wins**, and the rewards screen shows your XP and any level-ups.

### 7. Reconnect and keep going

If your connection drops, the game **handles reconnection automatically** and rejoins you to the room. The network chip in the game UI shows when you are offline.

---

## 🏆 Progression & Rewards

### Ranked Elo and tiers

Everyone starts at **1200 Elo**. Ratings never fall below **100**.

| Tier | Elo from | | Tier | Elo from |
| :--- | :---: | :---: | :--- | :---: |
| 🩷 **Mythic** | 2400 | | 🩵 **Platinum** | 1400 |
| 🟠 **Legend** | 2200 | | 🟡 **Gold** | 1250 |
| 🔴 **Grandmaster** | 2000 | | ⚪ **Silver** | 1100 |
| 🌸 **Master** | 1800 | | 🟤 **Bronze** | 900 |
| 🟣 **Diamond** | 1600 | | ⚫ **Iron** | 0 |
| 🟢 **Emerald** | 1500 | | | |

Check where you stand on the **Ranked**, **Global**, **Weekly** and **Monthly** leaderboard tabs.

### XP and levels

Online matches earn **XP**, and XP raises your **level**. Achievements and challenges pay out bonus XP too.

### Achievements

**30 achievements** (4 of them hidden) track milestones such as:

| Achievement | Goal |
| :--- | :--- |
| 🚪 **Rookie** | Finish your first match |
| 🏆 **First Victory** | Win your first match |
| 💥 **First Blood** | Capture your first piece |
| 🔁 **Hat Trick** → **Unstoppable** → **Hot Streak** | Win 3, 5 and 7 matches in a row |
| 👑 **Champion** → **Ludo Legend** → **Dominator** | Win 25, 50 and 100 matches |
| 🍀 **Lucky Six** | Roll five 6s in one match |
| 🛡️ **Perfect Game** | Win without losing a piece |
| 💪 **Comeback King** | Win after falling far behind |

### Daily and weekly challenges

Open **Achievements** for a **daily challenge** and **three weekly challenges** (for example *Finish a match*, *Capture 3 pieces*, *Bring 4 pieces home* or *Roll three 6s*). Everyone sees the same challenges, and each one pays XP and Season Points.

### 28-day Season Pass

- Every **online match** and every **finished challenge** adds **Season Points**.
- Each **100 points** unlocks the next of **20 reward tiers**: avatar frames, piece trails, reaction packs and bonus XP.
- Seasons last **28 days**, then a new season begins.

### What counts and what doesn't

| Mode | XP | Leaderboard / streaks / wins / achievements |
| :--- | :---: | :---: |
| Online rooms | ✅ Full | ✅ |
| Ranked | ✅ Full | ✅ (plus Elo) |
| Vs computer | 🔸 **25% XP**, up to **100 XP a day** (logged in and online) | ❌ |
| Pass & play | ❌ | ❌ |

> [!NOTE]
> Online rooms that include a computer player follow the **computer-game** rules above.

---

## 🎨 Customize Your Game

Open **Settings & Customize** from the home menu, or the **Settings** tab inside a game.

| Section | Options |
| :--- | :--- |
| **Appearance** | UI mode (**Light / Dark / Auto**), themes (including Monochrome), **Heart theme**, **house colour**, **avatar frame** |
| **Gameplay** | **Auto move** (Off / Only move / Autopilot), **Reactions & packs** editor, **Vibration** |
| **Graphics & account** | Graphics mode (**Lowest / Medium / Max**), start animation, **Install app**, change password, profile photo |
| **Music & audio** | Background music and volume, sound effects and volume, **music tracks & playlist** (including your own device tracks) |

Pick a **reaction pack**, then tweak any emoji or short message. Everyone sees your wording when you send it.

---

## 🗂️ Project Structure

```text
our-ludo/
├── index.html               # Complete game client (UI, game engine, Firebase sync)
├── manifest.webmanifest     # PWA manifest (any + maskable + svg icons & shortcuts)
├── sw.js                    # Service Worker for offline caching & fast loads
├── rules.json               # Firebase Realtime Database security & validation rules
├── netlify.toml             # Netlify hosting headers & cache rules
├── icons/                   # App icons (32, 64, 180, 192, 512, maskable, SVG)
├── assets/
│   ├── our-ludo-hero.svg    # Animated CSS/SVG README hero banner
│   ├── banner.png           # Original hero banner
│   └── banner-fade.png      # Banner with a soft fade-out (see scripts/)
├── music/                   # Background & synced room music tracks
├── sounds/                  # Dice, capture, turn & UI sound effects
├── scripts/
│   └── fade-banner.py       # Generates banner-fade.png from banner.png
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🧰 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Client** | Vanilla HTML, CSS and JavaScript in a single `index.html` |
| **Realtime backend** | Firebase Realtime Database + Firebase Authentication (Firebase JS SDK 10.12.2, loaded from the CDN) |
| **Effects** | [GSAP 3.12.5](https://gsap.com/) animations and [canvas-confetti 1.9.3](https://github.com/catdad/canvas-confetti) |
| **Typography** | Inter and Baloo 2 via Google Fonts |
| **PWA** | Web App Manifest + Service Worker |
| **Hosting** | Any HTTPS static host: Netlify, Firebase Hosting or GitHub Pages |

---

## 💻 Run Locally

No install step and no build. Serve the folder over HTTP (service workers need `localhost` or HTTPS):

```bash
# Option A: Python
python3 -m http.server 8080

# Option B: Node
npx serve .
```

Then open **http://localhost:8080**.

> [!TIP]
> Until you add a Firebase config, the app runs in **Demo mode**: rooms sync between tabs of the same browser, so you can open two tabs and test multiplayer on your own.

---

## 🚀 Deploy Your Own

### 1. Host the static site

&lt;details open&gt;
&lt;summary&gt;&lt;b&gt;Netlify (recommended)&lt;/b&gt;&lt;/summary&gt;

1. Fork or push this repository to GitHub.
2. Import it in [Netlify](https://app.netlify.com/). There is **no build command**, and the publish directory is `.`.
3. `netlify.toml` automatically sets `no-cache` on `sw.js` and `application/manifest+json` on `manifest.webmanifest`.

&lt;/details&gt;

&lt;details&gt;
&lt;summary&gt;&lt;b&gt;Firebase Hosting or GitHub Pages&lt;/b&gt;&lt;/summary&gt;

Both work too. Publish the repository root as-is. Keep `sw.js` uncached (or short-cached) so updates reach players quickly.

&lt;/details&gt;

### 2. Connect Firebase for online play

1. Create a Firebase project with **Authentication** and **Realtime Database** enabled.
2. Open `index.html`, find the `firebaseConfig` object, and replace it with your own project credentials.
3. Deploy the security rules:

   ```bash
   firebase deploy --only database
   ```

   Or paste the contents of `rules.json` into **Firebase Console → Realtime Database → Rules**.
4. For **ranked Elo and XP**, add the Cloud Functions that update ratings, and turn on **Firebase App Check** to keep clients honest.

> [!IMPORTANT]
> Firebase web API keys identify your project and are not secrets, so your **database rules** (and App Check) are what protect your data. Always deploy `rules.json` before going public.

### 3. Generate the faded banner (optional)

If you use `assets/banner-fade.png` instead of `assets/our-ludo-hero.svg`, generate it from your existing banner:

```bash
pip install pillow
python3 scripts/fade-banner.py
```

This writes `assets/banner-fade.png` with a transparent bottom fade that blends into both GitHub's light and dark themes.

---

## 🛠️ Troubleshooting

&lt;details&gt;
&lt;summary&gt;&lt;b&gt;I opened two tabs but can&#39;t play with a friend on another device.&lt;/b&gt;&lt;/summary&gt;

That is **Demo mode**. It only syncs between tabs of the same browser. Add your own Firebase config (see [Deploy Your Own](#-deploy-your-own)) for true online play.

&lt;/details&gt;

&lt;details&gt;
&lt;summary&gt;&lt;b&gt;The app doesn&#39;t update after I deploy changes.&lt;/b&gt;&lt;/summary&gt;

The service worker caches assets for speed. Make sure `sw.js` is served with `no-cache` (Netlify does this through `netlify.toml`), then refresh once or twice.

&lt;/details&gt;

&lt;details&gt;
&lt;summary&gt;&lt;b&gt;My computer games aren&#39;t counting on the leaderboard.&lt;/b&gt;&lt;/summary&gt;

That is by design. Games with a computer player give **25% XP** (up to 100 XP a day) and don't count for the leaderboard, win streaks, win counts or win achievements.

&lt;/details&gt;

&lt;details&gt;
&lt;summary&gt;&lt;b&gt;The &quot;Install app&quot; button is missing.&lt;/b&gt;&lt;/summary&gt;

Installation needs HTTPS (or `localhost`) and a browser that supports PWAs. On iOS, use **Share → Add to Home Screen** in Safari.

&lt;/details&gt;

---

## 📄 License

Released under the [MIT License](https://www.google.com/search?q=LICENSE).

&lt;div align=&quot;center&quot;&gt;

&lt;br /&gt;

**Made for game nights. Roll together. Race home. 🎲**

&lt;/div&gt;