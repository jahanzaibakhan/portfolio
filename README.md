# Jahanzaib Khan — Personal Portfolio

Server-rendered Node.js portfolio built with Express and EJS. Content lives in `data/content.js` so you can update copy without touching templates.

## Stack

- Node.js + Express
- EJS templates (`views/`)
- Vanilla CSS + JS (light/dark theme, scroll reveal, mobile nav)
- PM2 for production

## Local setup

```bash
cd portfolio
cp .env.example .env
npm install
npm start
```

Open `http://127.0.0.1:3070`.

## Content edits

Edit `data/content.js` for:

- Hero / about text
- Skills groups
- Project cards
- Contact links

Add assets to `public/assets/`:

- `Jahanzaib_Khan_CV.pdf` — CV download
- `profile.jpg` — optional profile photo (shows initials fallback if missing)

## Deploy (Cloudways / PM2)

This app uses the same PHP reverse-proxy pattern as other Node apps on Cloudways:

1. Sync project files to `public_html` on the server
2. `npm install --production` in `public_html`
3. Start with PM2 (on Cloudways app user, set `PM2_HOME` inside `public_html` if home dir is not writable):

```bash
cd ~/public_html
mkdir -p .pm2
NPM_CONFIG_CACHE=$HOME/tmp/npm-cache npm install --omit=dev
PM2_HOME=$PWD/.pm2 pm2 start ecosystem.config.js
PM2_HOME=$PWD/.pm2 pm2 save
```

4. `index.php` proxies Apache/nginx traffic to Node on `127.0.0.1:3070`

### Cloudflare

The app sets cache headers so Cloudflare does not break layout or serve stale HTML:

| Content | Cache-Control |
|---------|----------------|
| HTML (`/`, `/resume`) | `no-store` — always fresh from origin |
| CSS / JS | `public, max-age=86400, must-revalidate` |
| Images / PDF | `public, max-age=604800, must-revalidate` |

Recommended Cloudflare settings:

- **Caching → Configuration**: Standard or Conservative
- **Page Rule / Cache Rule**: Bypass cache for `*yourdomain.com/*` HTML paths, or rely on origin `CDN-Cache-Control: no-store` (already sent)
- **Speed → Optimization**: Auto Minify for CSS/JS is fine; do not enable Rocket Loader (can break vanilla JS)
- After deploys, use **Purge Cache → Purge Everything** once if CSS looks stale

Health check: `GET /health`

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3070` | Local listen port |
| `HOST` | `127.0.0.1` | Bind address |
| `NODE_ENV` | `production` | Environment |

See `.env.example`.
