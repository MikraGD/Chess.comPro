# ♟️ Chess.com Pro

A feature-rich, **100% static** chess web app built with vanilla HTML/CSS/JS (ES6+). Play vs AI bots, solve puzzles, learn from structured courses, and challenge friends in real-time online multiplayer — all deployable to Cloudflare Pages or GitHub Pages with zero build step.

[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/MikraGD/Chess.comPro)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?logo=supabase)](https://supabase.com)

![Stars](https://img.shields.io/github/stars/MikraGD/Chess.comPro?style=social)
![Forks](https://img.shields.io/github/forks/MikraGD/Chess.comPro?style=social)
![Issues](https://img.shields.io/github/issues/MikraGD/Chess.comPro)
![Last Commit](https://img.shields.io/github/last-commit/MikraGD/Chess.comPro)

### 📊 Repository Stats

<p align="center">
  <img src="https://api.star-history.com/svg?repos=MikraGD/Chess.comPro&type=Date" alt="Star History Chart" width="600" />
</p>

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=MikraGD&repo=Chess.comPro&layout=pie&theme=tokyonight&hide_border=true" alt="Language Breakdown" width="400" />
</p>

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=MikraGD&repo=Chess.comPro&show_icons=true&theme=tokyonight&hide_border=true&count_private=true" alt="Repo Stats" width="480" />
</p>

---

## ✨ Features

### 🎮 Play vs Computer
- **10 AI Personalities** — from Beginner (800) to Grandmaster (3200+)
- **Time Controls**: Casual, Bullet (1m), Blitz (3m/5m), Rapid (10m/15+10)
- **Color Choice** — White, Black, or Random
- **Engine Analysis** — Stockfish-powered eval bar, hints, takebacks
- **Game Review** — Move-by-move analysis with advantage chart

### 📚 Learn Chess
- **14 Structured Lessons** across 6 categories (Basics, Tactics, Endgames, Strategy, Openings, Elite)
- **Tier-gated Content** — Free, Gold, Diamond, Platinum unlocks
- **Progress Tracking** — LocalStorage persistence with streak counter

### 🧩 Puzzles
- **8 Themed Puzzles** (Forks, Pins, Sacrifices, Mates, Combinations)
- **Elo Rating System** — Dynamic rating updates on solve
- **Daily Limits** — Free: 5/day | Diamond+: Unlimited
- **Streak Counter** — Fire streak 🔥 for consecutive solves

### 👥 Social
- **Friends List** — Online status, challenge, message
- **Global Leaderboard** — Elo rankings with tier badges
- **Activity Feed** — Recent games, upgrades, achievements

### 🌐 Online Multiplayer *(Diamond+)*
- **Room-based Matchmaking** — 6-character codes (e.g., `K7M9X2`)
- **Real-time Sync** — Supabase Realtime (`postgres_changes`) — sub-second move propagation
- **Create/Join/Spectate** — Host as White, join as Black
- **Resign/Draw/Timeout** — Full game lifecycle

### 💎 Subscription Tiers (MikraPay Wallet)
| Tier | Price (mo/yr) | Features |
|------|---------------|----------|
| **Free** | — | Play vs Bots, Basic Puzzles, Beginner Lessons |
| **Gold** | $4.99 / $49.99 | Advanced Tactics, Rook Endgames, Pawn Structures |
| **Diamond** | $9.99 / $99.99 | **Online Play**, Sicilian/Ruy López/QG Courses, Unlimited Puzzles |
| **Platinum** | $19.99 / $199.99 | AI Personalized Training, GM Analysis, Repertoire Builder |

- **Virtual Wallet** — Balance, virtual cards, transaction history
- **PayWall** — Automatic gate on premium features
## This is a joke to chess.com with their paywall, MikraPay lets you top ups for free! So don't worry :)

### 🎨 Themes & UX
- **5 Themes**: Green (classic), Wood, Blue, Charcoal, Neon
- **Responsive** — Desktop sidebar + Mobile bottom tabs
- **Sound FX** — Web Audio API synthesized (move, capture, check, win)
- **Keyboard Shortcuts** — Arrow keys nav, F=flip, H=hint, T=takeback

---

## 🚀 Quick Start

### Prerequisites
- [Supabase Account](https://supabase.com) (free tier works)
- GitHub account (for Pages deploy)

### 1. Clone & Setup
```bash
git clone https://github.com/MikraGD/Chess.comPro.git
cd Chess.comPro
```

### 2. Configure Supabase
1. Create project at [supabase.com](https://supabase.com)
2. **Authentication** → Providers → Enable **Email** + **Anonymous**
3. **SQL Editor** → Run `sql/games_table.sql`
4. **Realtime** → Enable for `games` table
5. **Settings** → API → Copy **Project URL** & **Anon Key**

### 3. Add Keys
Edit two files with your credentials:

**`js/auth.js`** (lines 12-13):
```js
const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

**`pages/auth/reset.html`** (lines 278-279):
```js
const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

### 4. Local Dev
```bash
# Any static server works
npx serve .
# or
python -m http.server 8080
# Open http://localhost:8080
```

### 5. Deploy
| Platform | Steps |
|----------|-------|
| **Cloudflare Pages** | Connect repo → Build: *(empty)* → Output: `/` |
| **GitHub Pages** | Settings → Pages → Source: `main` / `/ (root)` |

---

## 🏗️ Architecture

```
Chess.comPro/
├── index.html          # Entry point (8KB) — auth guard + dynamic imports
├── css/styles.css      # All styles (40KB, 1472 lines)
├── js/
│   ├── app.js          # Core game logic (156KB, 3447 lines)
│   ├── auth.js         # Supabase Auth (ESM via CDN)
│   └── online.js       # Realtime multiplayer
├── pages/
│   └── auth/
│       ├── login.html  # Email/password + Guest tabs
│       └── reset.html  # Password reset
├── sql/
│   └── games_table.sql # Games table + RLS + Realtime
├── chess.min.js        # chess.js v0.10.3 (FIDE rules)
└── pieces_svg.json     # 12 embedded SVG piece definitions
```

### Key Technical Decisions
- **Zero Build Step** — ES modules via `<script type="module">`, CDN deps
- **Embedded Assets** — SVG pieces as data URIs, no image requests
- **localStorage Persistence** — Tier, wallet, preferences, puzzle Elo, streaks
- **Supabase via CDN** — `@supabase/supabase-js@2` from jsDelivr
- **Realtime** — `postgres_changes` on `games` table (no WebSocket server needed)
- **RLS Policies** — Row-level security for multiplayer integrity

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Development Setup
```bash
git clone https://github.com/MikraGD/Chess.comPro.git
cd Chess.comPro
# No install needed — open index.html directly or use any static server
```

### Ways to Contribute
| Type | Examples |
|------|----------|
| 🐛 **Bug Fixes** | Move validation, UI glitches, mobile layout |
| ✨ **Features** | New bot personalities, puzzle packs, lesson content |
| 🎨 **Design** | Theme improvements, animations, accessibility |
| 📖 **Docs** | Tutorials, API docs, deployment guides |
| 🌐 **i18n** | Translation files (currently English only) |

### Pull Request Process
1. Fork the repo
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feat/amazing-feature`
5. Open a Pull Request

### Code Style
- **Vanilla JS (ES6+)** — No frameworks, no build tools
- **CSS Custom Properties** — For theming
- **Semantic HTML** — Accessibility first
- **Modular Imports** — `import { Auth } from './js/auth.js'`

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **chess.js** — FIDE-compliant move generation/validation
- **Stockfish** — Engine analysis (via Web Worker)
- **Supabase** — Auth + Database + Realtime (free tier generous)
- **Cloudflare Pages** — Global edge deployment, zero config

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/MikraGD/Chess.comPro/issues)
- **Discussions**: [GitHub Discussions](https://github.com/MikraGD/Chess.comPro/discussions)
- **Email**: mikragd@users.noreply.github.com

---

<p align="center">
  Made with ♟️ by <a href="https://github.com/MikraGD">MikraGD</a> and contributors
</p>

<p align="center">
  <a href="https://github.com/MikraGD/Chess.comPro/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=MikraGD/Chess.comPro" alt="Contributors" />
  </a>
</p>
