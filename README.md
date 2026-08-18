# Jahanzaib Khan — Personal Portfolio

Server-rendered Node.js portfolio built with Express and EJS. Two homepage themes (classic + bento dashboard), admin login, and DB-backed project management.

## Stack

- Node.js + Express + EJS
- MariaDB + Knex (projects + theme setting)
- Vanilla CSS + JS (light/dark theme, scroll reveal, bento grid)
- PM2 for production

## Local setup

```bash
cd portfolio
cp .env.example .env
# Add DB_PASSWORD from Cloudways Application Access → Database
npm install
node scripts/init-db.js   # creates tables + seeds projects
npm start
```

Open `http://127.0.0.1:3070`.

## Themes

| Theme | Description |
|-------|-------------|
| **classic** | Scrolling sections portfolio (default) |
| **bento** | Grafana/OpsGenie-style dashboard grid |

Switch themes at `/REDACTEDb` → Dashboard → Active Theme. `/resume` always uses the classic document layout.

## Admin

- `/REDACTEDb` — hidden admin URL (session auth via `ADMIN_USERNAME` / `ADMIN_PASSWORD`)
- Theme switcher (stored in DB `settings.active_theme`)
- Projects CRUD at `/REDACTEDb/projects`
- Skills CRUD at `/REDACTEDb/skills` (classic + bento themes)

## Content edits

| Source | What |
|--------|------|
| `data/content.js` | Hero, about, skills, contact, static project fallback |
| Admin → Projects | Live project cards (when DB connected) |
| `public/assets/` | CV PDF, profile photo |

## Deploy (Cloudways / PM2)

App path: `public_html` on Cloudways app `bgnzrfprmq` (port **3070**).

```bash
# From local machine
rsync -avz --delete -e "ssh -i ~/.ssh/REDACTED" \
  --exclude node_modules --exclude .git --exclude .pm2 --exclude .env \
  ~/Documents/GitHub/portfolio/ portfolio@REDACTED:public_html/

# On server
ssh -i ~/.ssh/REDACTED portfolio@REDACTED
cd public_html
cp .env.example .env   # fill DB_PASSWORD + SESSION_SECRET + ADMIN_PASSWORD
NPM_CONFIG_CACHE=$HOME/tmp/npm-cache npm install --omit=dev
node scripts/init-db.js
PM2_HOME=$PWD/.pm2 pm2 restart portfolio --update-env
```

`index.php` proxies Apache/nginx traffic to Node on `127.0.0.1:3070`.

Health check: `GET /health` → `{ ok, version, db, theme }`

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3070` | Listen port |
| `HOST` | `127.0.0.1` | Bind address |
| `DB_*` | — | MariaDB credentials (Cloudways app DB) |
| `SESSION_SECRET` | — | Express session secret |
| `ADMIN_USERNAME` | `admin` | Admin login user |
| `ADMIN_PASSWORD` | — | Admin login password |
| `ACTIVE_THEME` | — | Optional override: `classic` or `bento` |

See `.env.example`.

## Cloudflare

HTML routes send `CDN-Cache-Control: no-store`. Purge cache after deploys if CSS looks stale.
