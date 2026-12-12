# ACM CodeNite 2027 — Official Hackathon Portal

Full-stack Flask web app for managing ACM CodeNite 2027 — a national 12-hour hackathon hosted at MITS Gwalior.

---

## 🚀 Quick Start (Local)

```bash
pip install -r requirements.txt
python app.py          # http://127.0.0.1:5000
```

---

## 🗂️ Project Structure

```
app.py              → Main Flask app — all routes & logic
db.py               → DB connection (NeonDB PostgreSQL / SQLite fallback)
admin_core.py       → Admin auth, audit log, CSV export
content.py          → Static site text (SITE dict)
seed_events.py      → Events DB tables + seed data
seed_prizes.py      → Prizes DB tables + seed data
seed_about_faq.py   → About + FAQ DB tables + seed data

templates/          → Jinja2 HTML templates
static/css/         → Compiled CSS (edit .src.css files)
static/js/          → Frontend JS
static/images/      → Backgrounds, logos, characters
static/uploads/     → Payment screenshots (legacy)
```

---

## ⚙️ Environment Variables (.env)

```env
SECRET_KEY=your-secret-key
DATABASE_URL=postgresql://user:pass@host/dbname
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-admin-password
ADMIN_SECRET_SLUG=ops-gateway-2027
ALLOWED_EMAIL_DOMAIN=
```

---

## 🌐 Public Routes

| Route | Page |
|-------|------|
| `/` or `/login` | Team login |
| `/team-registration` | Register new team (4–6 members) |
| `/dashboard` | Team portal — members + PPT upload |
| `/events` | Schedule, tracks, rounds, submission forms |
| `/prizes` | Prize pool & podium |
| `/about` | ACM chapter info |
| `/faq` | FAQ |

---

## 🔐 Admin Portal

Accessible at `/<ADMIN_SECRET_SLUG>` (set in `.env`).

| Route | Purpose |
|-------|---------|
| `/<slug>/dashboard` | Stats — teams, members, R1 submissions, shortlisted |
| `/<slug>/teams` | Full team & roster directory |
| `/<slug>/submissions` | Review PPT submissions, evaluate, promote teams |
| `/<slug>/content` | CMS — edit events, prizes, about, FAQ live |
| `/<slug>/export/teams` | Download all teams as CSV |

---

## 📤 PPT / File Submissions

- Round 1 PDF stored in **NeonDB** as `BYTEA` — no filesystem dependency
- Files persist across Render deploys
- Download via `/submission/file/<sub_id>`
- Round 2 README via `/submission/readme/<sub_id>`

---

## 🗄️ Database

NeonDB (PostgreSQL) in production, SQLite locally.

```
users, teams, members
event_rounds, team_submissions (file_data BYTEA)
event_tracks, event_problems, event_schedule
prize_podium, prize_perks
about_info, about_pillars
faq_categories, faq_items
admins, admin_audit_log
```

---

## 🎨 Edit Styling

```bash
cd static && python build.py
```

Regenerates `style.css` + `responsive.css` from `.src.css` files (px → rem).

### Layouts
- **Desktop** (≥1100px): full window, no scroll
- **Tablet** (700–1099px): single column
- **Mobile** (≤699px): phone design

---

## 🔄 Hackathon Flow

```
Register → Login → Dashboard
    ↓
Round 1: Upload PPT (PDF) → NeonDB
    ↓
Admin shortlists → qualified_round = 2
    ↓
Round 2: GitHub + demo video + README
    ↓
Offline Finale: Live at MITS Campus
```

---

## 🌍 Deployment (Render)

1. Push to GitHub
2. Connect repo on render.com
3. Add env variables in Render dashboard
4. Deploy ✅

Add `https://your-app.onrender.com/api/ping` to UptimeRobot (14 min interval) to prevent free-tier sleep.

---

## 🔌 External Services

| Service | Purpose |
|---------|---------|
| NeonDB | PostgreSQL — teams, submissions, files |
| Render | Hosting |
| Google Fonts | Plus Jakarta Sans + JetBrains Mono |
