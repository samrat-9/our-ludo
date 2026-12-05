<div align="center">

<img src="assets/banner.png" alt="Our Ludo — Realtime Multiplayer Ludo" width="100%" />

<br />
<br />

<img src="icons/icon-192.png" alt="Our Ludo Icon" width="88" height="88" />

# Our Ludo

**Fast, polished, realtime multiplayer Ludo PWA — built for phones and desktop.**

[![Play Live](https://img.shields.io/badge/Play%20Live-ourludo0.netlify.app-0f3d3b?style=for-the-badge&logo=netlify&logoColor=white)](https://ourludo0.netlify.app/)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://ourludo0.netlify.app/)
[![Firebase RTDB](https://img.shields.io/badge/Backend-Firebase%20RTDB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](#firebase-setup)
[![License: MIT](https://img.shields.io/badge/License-MIT-2ec27e?style=for-the-badge)](LICENSE)

[Play Now](https://ourludo0.netlify.app/) · [Features](#features) · [Game Modes](#game-modes) · [Project Structure](#project-structure) · [Deploy Your Own](#deploy-your-own)

</div>

---

## Play Live

Launch directly in your browser or install as a standalone app on iOS, Android, or Desktop:

👉 **[https://ourludo0.netlify.app/](https://ourludo0.netlify.app/)**

> **No backend required to test:** Open in two browser tabs or use **vs Bots** / **Pass & Play** immediately, or connect your own Firebase project for online multiplayer, ranked matchmaking, friends, and DMs.

---

## Features

- **Realtime Online Multiplayer** — Create or join 2–4 player rooms with short shareable codes, spectator mode, host controls, and automatic reconnection handling.
- **4 Game Modes** — **Classic**, **Quick** (1 token out), **Rush** (2 tokens out), and **Team 2v2**.
- **Ranked Matchmaking & Elo** — Queue-based `r2` / `r4` matchmaking, Elo ratings, seasonal tracks, achievements, and weekly/monthly leaderboards.
- **Mobile-First PWA Experience** — Installable home-screen app, adaptive light/dark UI, swipe-down bottom sheets, optional shake-to-roll motion support, and offline asset caching via `sw.js`.
- **Social & Room Hangouts** — Friends list, relationship tags, realtime DMs with typing indicators and read receipts, in-game chat, animated reactions, and synced room music.
- **Zero-Build Static Architecture** — Single-page HTML/CSS/JS app with pre-generated icons (`icons/`) and hardened Firebase Realtime Database rules (`rules.json`).

---

## Game Modes

| Mode | Players | Starting Tokens Out | Win Condition |
| :--- | :---: | :---: | :--- |
| **Classic** | 2–4 | 0 | Move all 4 tokens home |
| **Quick** | 2–4 | 1 | Move all 4 tokens home |
| **Rush** | 2–4 | 2 | Move all 4 tokens home |
| **Team 2v2** | 4 (2v2) | 0 | Both teammates finish all tokens |

---

## Project Structure

```text
our-ludo/
├── index.html               # Complete game client (UI, game engine, Firebase sync)
├── manifest.webmanifest     # PWA manifest (any + maskable + svg icons & shortcuts)
├── sw.js                    # Service Worker for offline caching & fast loads
├── rules.json               # Firebase Realtime Database security & validation rules
├── netlify.toml             # Netlify hosting headers & cache rules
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

1. Fork or push this repository to GitHub.
2. Import the repository in [Netlify](https://app.netlify.com/) (no build command needed — publish directory is `.`).
3. `netlify.toml` automatically sets `no-cache` on `sw.js` and `application/manifest+json` on `manifest.webmanifest`.

### 2. Firebase Setup

1. Create a Firebase project with **Authentication** (Google / Email / Anonymous as desired) and **Realtime Database**.
2. Update the Firebase config object inside `index.html` with your project credentials.
3. Deploy `rules.json` to your Realtime Database:

```bash
firebase deploy --only database
```

Or paste the contents of `rules.json` directly into **Firebase Console → Realtime Database → Rules**.

---

## License

Released under the [MIT License](LICENSE).
