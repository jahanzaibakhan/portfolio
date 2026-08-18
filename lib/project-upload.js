const path = require('path');
const multer = require('multer');
const { saveProjectImage, deleteProjectImage } = require('./project-image');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPEG, PNG, WebP, or GIF images are allowed'));
  },
});

const projectImageUpload = upload.single('image');

function parseProjectBody(body, file, existing) {
  const payload = {
    title: body.title,
    description: body.description,
    tags: body.tags,
    status: body.status,
    card_size: body.card_size,
    last_updated: body.last_updated,
    sort_order: body.sort_order,
    image_url: existing?.image_url || null,
  };

  if (body.remove_image === '1') {
    if (payload.image_url) deleteProjectImage(payload.image_url);
    payload.image_url = null;
  }

  if (file) {
    if (payload.image_url) deleteProjectImage(payload.image_url);
    payload.image_url = saveProjectImage(file, body.title);
  }

  return payload;
}

module.exports = { projectImageUpload, parseProjectBody };
