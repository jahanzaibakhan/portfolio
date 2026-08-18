const fs = require('fs');
const path = require('path');

const SETTINGS_FILE = path.join(__dirname, '../data/settings.json');

function readAll() {
  try {
    return JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'));
  } catch (err) {
    return {};
  }
}

function writeAll(data) {
  fs.mkdirSync(path.dirname(SETTINGS_FILE), { recursive: true });
  fs.writeFileSync(SETTINGS_FILE, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function getFileSetting(key, fallback = null) {
  const settings = readAll();
  return Object.prototype.hasOwnProperty.call(settings, key) ? settings[key] : fallback;
}

function setFileSetting(key, value) {
  const settings = readAll();
  settings[key] = value;
  writeAll(settings);
}

module.exports = { getFileSetting, setFileSetting };
