require('dotenv').config();

const path = require('path');
const express = require('express');
const content = require('./data/content');

const app = express();
const PORT = parseInt(process.env.PORT || '3070', 10);
const HOST = process.env.HOST || '127.0.0.1';
const isProd = process.env.NODE_ENV === 'production';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('etag', true);

/** Dynamic HTML must not be cached at Cloudflare or the browser edge. */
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

app.get('/', noCacheHtml, (_req, res) => {
  res.render('index', { content, page: 'home' });
});

app.get('/resume', noCacheHtml, (_req, res) => {
  res.render('resume', { content, page: 'resume' });
});

app.get('/health', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, app: 'portfolio' });
});

app.use((_req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`[portfolio] Running on http://${HOST}:${PORT}`);
});
