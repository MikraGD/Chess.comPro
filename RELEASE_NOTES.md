# Chess.com Pro — Release Notes

## v1.0.0 "Checkmate" — Initial Release

**Date**: 2025-12-02  
**Commit**: `9e492a6`  
**Branch**: `main`

---

### 🎯 Overview
First public release of Chess.com Pro — a fully-featured, 100% static chess web application with AI opponents, structured learning, puzzles, social features, and real-time online multiplayer.

---

### ✨ Major Features

#### ♟️ Play vs Computer
- **10 AI Bot Personalities** — ELO range 800–3200+
  - Beginner (800), Casual (1100), Club (1400), Intermediate (1600)
  - Advanced (1900), Expert (2200), Master (2500), Grandmaster (2800)
  - Super GM (3000), Engine (3200)
- **Time Controls**: Casual / 1min / 3min / 5min / 10min / 15+10
- **Play as**: White / Black / Random
- **Engine Integration**: Stockfish 16 via Web Worker (depth 18+)
- **Game Tools**: Hints, Takebacks, Draw offers, Resign, Flip board
- **Game Review**: Move classification, accuracy %, advantage chart, coach feedback

#### 📚 Learn Chess
- **14 Lessons** across 6 categories:
  - *Beginner*: Basics, Checkmates, Opening Principles
  - *Tactics*: Forks/Skewers, Pins/Discoveries
  - *Endgames*: Rook Endgames
  - *Strategy*: Pawn Structures, Prophylaxis
  - *Openings*: Sicilian, Ruy López, Queen's Gambit
  - *Elite*: AI Training, GM Analysis, Repertoire Builder
- **Tier-gated access**: Free → Gold → Diamond → Platinum
- **Progress tracking** with localStorage persistence

#### 🧩 Puzzles
- **8 Themed Puzzles** with dynamic ELO rating (700–1800)
- **Themes**: Forks, Pins, Scholar's Mate, Ruy López, Back-rank, Greek Gift, Knight Invasion, Master Combo
- **Daily limits**: Free = 5/day, Diamond+ = unlimited
- **Streak counter** 🔥 with localStorage persistence

#### 👥 Social
- **Friends System**: Online status, challenge, message
- **Leaderboard**: Global ELO rankings with tier badges
- **Activity Feed**: Real-time game results, upgrades, puzzle streaks

#### 🌐 Online Multiplayer *(Diamond+ Tier)*
- **Room-based matchmaking** with 6-character codes (e.g., `K7M9X2`)
- **Supabase Realtime** via `postgres_changes` — sub-second move sync
- **Host as White**, Join as Black, Spectate active games
- **Full lifecycle**: Create → Wait → Play → Resign/Draw/Checkmate
- **RLS-secured** games table with row-level policies

#### 💎 Subscription & MikraPay Wallet
| Tier | Monthly | Yearly | Key Features |
|------|---------|--------|--------------|
| Free | — | — | Bots, Basic Puzzles, Beginner Lessons |
| Gold | $4.99 | $49.99 | Advanced Tactics, Endgames, Strategy |
| Diamond | $9.99 | $99.99 | **Online Play**, Openings, Unlimited Puzzles |
| Platinum | $19.99 | $199.99 | AI Training, GM Analysis, Repertoire Builder |

- **Virtual Wallet**: Balance, virtual cards, transaction history
- **PayWall**: Automatic gating on premium features
- **Secret Code**: `MIKRA` → instant Diamond unlock

#### 🎨 Themes & UX
- **5 Themes**: Green (default), Wood, Blue, Charcoal, Neon
- **CSS Custom Properties** for instant theme switching
- **Responsive**: Desktop sidebar + Mobile bottom navigation
- **Sound FX**: Web Audio API (move, capture, check, win, error)
- **Keyboard Shortcuts**: Arrows (nav), F (flip), H (hint), T (takeback)

#### 🔐 Authentication (Supabase)
- **Email/Password** signup & signin
- **Anonymous/Guest** mode (no email required)
- **Password Reset** flow
- **Session Persistence** via localStorage
- **Auth Guard** on main app — redirects to login if unauthenticated
- **User Profile** in nav: avatar, username, ELO, tier badge, logout

---

### 🏗️ Technical Architecture

| Component | Technology |
|-----------|------------|
| **Core** | Vanilla HTML/CSS/JS (ES6+) — no build step |
| **Chess Engine** | `chess.js` v0.10.3 (FIDE rules) |
| **AI/Analysis** | Stockfish 16 (Web Worker) |
| **Auth/DB/Realtime** | Supabase JS SDK v2 via CDN (jsDelivr) |
| **Deployment** | 100% Static — Cloudflare Pages / GitHub Pages |
| **Styling** | CSS Custom Properties, Flexbox/Grid |
| **Persistence** | localStorage (tier, wallet, prefs, ratings, streaks) |
| **Assets** | Embedded SVG pieces (data URIs) — zero image requests |

#### File Structure
```
├── index.html          # 8KB entry point (auth guard + dynamic imports)
├── css/styles.css      # 40KB all styles
├── js/
│   ├── app.js          # 156KB core logic (3447 lines)
│   ├── auth.js         # Supabase Auth module
│   └── online.js       # Realtime multiplayer
├── pages/auth/
│   ├── login.html      # Email/password + Guest tabs
│   └── reset.html      # Password reset
├── sql/games_table.sql # Games table + RLS + Realtime
├── chess.min.js        # chess.js library
└── pieces_svg.json     # 12 piece definitions
```

---

### 🔧 Setup Requirements

1. **Supabase Project** (free tier)
   - Enable Email + Anonymous auth providers
   - Run `sql/games_table.sql` in SQL Editor
   - Enable Realtime for `games` table
   - Copy Project URL + Anon Key

2. **Configure Keys** in two files:
   - `js/auth.js` (lines 12-13)
   - `pages/auth/reset.html` (lines 278-279)

3. **Deploy** (choose one):
   - **Cloudflare Pages**: Connect repo → Build: *(none)* → Output: `/`
   - **GitHub Pages**: Settings → Pages → Source: `main` / `/ (root)`

---

### 📦 What's Included

- ✅ Complete single-page application
- ✅ Modular ES6 imports (no bundler needed)
- ✅ Comprehensive README.md with contribution guide
- ✅ SQL for multiplayer schema + RLS + Realtime
- ✅ Auth pages (login, password reset)
- ✅ Embedded assets (pieces, icons, sounds)

---

### 🐛 Known Limitations (v1.0.0)

| Area | Limitation | Planned Fix |
|------|------------|-------------|
| Online | No clock sync between clients | v1.1: Shared server time |
| Online | No rematch button after game over | v1.1: Rematch flow |
| Bots | Fixed personalities, no adaptive difficulty | v1.2: ML-based adaptation |
| Puzzles | Only 8 puzzles (static) | v1.1: 100+ from Lichess DB |
| Mobile | Landscape board sizing | v1.1: Improved layout |
| i18n | English only | v1.2: Translation framework |

---

### 🚀 Upcoming (Roadmap)

| Version | Target | Highlights |
|---------|--------|------------|
| **v1.1** | Q1 2025 | Rematch, clock sync, puzzle DB, mobile polish |
| **v1.2** | Q2 2025 | Tournaments, friend invites, i18n, adaptive AI |
| **v2.0** | Q3 2025 | PWA/offline, variants (Chess960, Crazyhouse), Spectator mode |

---

### 📄 License

MIT — see [LICENSE](LICENSE)

---

### 👥 Credits

- **Author**: [MikraGD](https://github.com/MikraGD)
- **Engine**: [chess.js](https://github.com/jhlywa/chess.js) by Jeff Hlywa
- **Analysis**: [Stockfish](https://stockfishchess.org/) by the Stockfish developers
- **Backend**: [Supabase](https://supabase.com/) — Auth, Postgres, Realtime
- **Hosting**: [Cloudflare Pages](https://pages.cloudflare.com/)

---

> **Release Tag**: `v1.0.0`  
> **Git Tag Command**: `git tag -a v1.0.0 -m "v1.0.0 Checkmate" && git push origin v1.0.0`