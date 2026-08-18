const fs = require('fs');
const path = require('path');

const UPLOAD_DIR = path.join(__dirname, '../public/assets/projects');
const PUBLIC_PREFIX = '/assets/projects/';

function ensureUploadDir() {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

function slugify(text) {
  return String(text || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'project';
}

function saveProjectImage(file, title) {
  if (!file || !file.buffer) return null;
  ensureUploadDir();
  const ext = path.extname(file.originalname || '').toLowerCase();
  const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
  const filename = `${slugify(title)}-${Date.now()}${safeExt}`;
  const absolutePath = path.join(UPLOAD_DIR, filename);
  fs.writeFileSync(absolutePath, file.buffer);
  return `${PUBLIC_PREFIX}${filename}`;
}

function deleteProjectImage(imageUrl) {
  if (!imageUrl || !imageUrl.startsWith(PUBLIC_PREFIX)) return;
  const filename = path.basename(imageUrl);
  const absolutePath = path.join(UPLOAD_DIR, filename);
  if (fs.existsSync(absolutePath)) {
    fs.unlinkSync(absolutePath);
  }
}

module.exports = {
  UPLOAD_DIR,
  saveProjectImage,
  deleteProjectImage,
};
