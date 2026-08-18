require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');
const { loadContent, staticContent } = require('./lib/content');
const db = require('./lib/db');
const adminRoutes = require('./routes/admin');
const { ADMIN_BASE } = require('./lib/admin-path');

const app = express();
const PORT = parseInt(process.env.PORT || '3070', 10);
const HOST = process.env.HOST || '127.0.0.1';
const isProd = process.env.NODE_ENV === 'production';

const CV_FILE = path.join(__dirname, 'public/assets/Jahanzaib_Khan_CV.pdf');
const CV_FILENAME = staticContent.site.cvFileName;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('etag', true);
app.set('trust proxy', 1);

app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'portfolio-dev-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
}));

function noCacheHtml(_req, res, next) {
  res.set({
    'Cache-Control': 'private, no-cache, no-store, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    'Cloudflare-CDN-Cache-Control': 'no-store',
    Pragma: 'no-cache',
    Expires: '0',
  });
  next();
}

app.get('/download/cv', (_req, res) => {
  res.download(CV_FILE, CV_FILENAME, (err) => {
    if (err && !res.headersSent) res.status(404).send('CV file not found');
  });
});

app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: isProd ? '7d' : 0,
  etag: true,
  lastModified: true,
  setHeaders(res, filePath) {
    if (/\.(css|js)$/.test(filePath)) {
      res.set('Cache-Control', 'public, max-age=86400, must-revalidate');
    } else if (/\.(jpe?g|png|gif|webp|svg|ico|pdf)$/.test(filePath)) {
      res.set('Cache-Control', 'public, max-age=604800, must-revalidate');
    }
  },
}));

app.set('adminBase', ADMIN_BASE);
app.use(ADMIN_BASE, noCacheHtml, adminRoutes);
app.use('/admin', (_req, res) => res.status(404).send('Not found'));

app.head('/', (_req, res) => {
  res.status(200).end();
});

app.get('/', noCacheHtml, async (_req, res, next) => {
  try {
    const content = await loadContent();
    const theme = await db.getActiveTheme();
    if (theme === 'bento') {
      return res.render('bento/index', { content });
    }
    return res.render('index', { content, page: 'home' });
  } catch (err) {
    next(err);
  }
});

app.get('/resume', noCacheHtml, async (_req, res, next) => {
  try {
    const content = await loadContent();
    res.render('resume', { content, page: 'resume' });
  } catch (err) {
    next(err);
  }
});

app.get('/health', async (_req, res) => {
  res.set('Cache-Control', 'no-store');
  const dbOk = await db.isDbReady();
  const theme = await db.getActiveTheme();
  res.json({ ok: true, app: 'portfolio', version: '2.0.0', db: dbOk, theme });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).send('Server error');
});

app.use((_req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`[portfolio] Running on http://${HOST}:${PORT}`);
});
