const bcrypt = require('bcryptjs');
const { ADMIN_BASE } = require('./admin-path');

function requireAuth(req, res, next) {
  if (req.session && req.session.admin) return next();
  return res.redirect(ADMIN_BASE);
}

async function verifyAdmin(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME || 'admin';
  const expectedHash = process.env.ADMIN_PASSWORD_HASH;
  const plainPassword = process.env.ADMIN_PASSWORD;

  if (username !== expectedUser) return false;

  if (expectedHash) {
    return bcrypt.compare(password, expectedHash);
  }
  if (plainPassword) {
    return password === plainPassword;
  }
  return false;
}

module.exports = { requireAuth, verifyAdmin, ADMIN_BASE };
