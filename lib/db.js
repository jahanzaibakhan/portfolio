const knex = require('knex');
const { getFileSetting, setFileSetting } = require('./settings-file');

let db;
let dbReady = null;

function hasDbConfig() {
  return Boolean(process.env.DB_USER && process.env.DB_NAME && process.env.DB_PASSWORD);
}

function getDb() {
  if (db) return db;
  db = knex({
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    },
    pool: { min: 0, max: 5 },
  });
  return db;
}

async function isDbReady() {
  if (dbReady !== null) return dbReady;
  if (!hasDbConfig()) {
    dbReady = false;
    return false;
  }
  try {
    await getDb().raw('SELECT 1');
    dbReady = true;
  } catch (err) {
    console.warn('[db] connection failed:', err.message);
    dbReady = false;
  }
  return dbReady;
}

async function getSetting(key, fallback = null) {
  if (await isDbReady()) {
    const row = await getDb()('settings').where({ key }).first();
    if (row) return row.value;
  }
  return getFileSetting(key, fallback);
}

async function setSetting(key, value) {
  const stringValue = String(value);
  if (await isDbReady()) {
    await getDb().raw(
      'INSERT INTO settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
      [key, stringValue]
    );
  }
  setFileSetting(key, stringValue);
}

async function getActiveTheme() {
  const theme = await getSetting('active_theme', 'classic');
  return theme === 'bento' ? 'bento' : 'classic';
}

async function getProjects() {
  if (!(await isDbReady())) return [];
  const rows = await getDb()('projects').orderBy('sort_order', 'asc').orderBy('id', 'asc');
  return rows.map(normalizeProject);
}

async function getProject(id) {
  if (!(await isDbReady())) return null;
  const row = await getDb()('projects').where({ id }).first();
  return row ? normalizeProject(row) : null;
}

async function createProject(data) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  const [id] = await getDb()('projects').insert(projectPayload(data));
  return getProject(id);
}

async function updateProject(id, data) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  await getDb()('projects').where({ id }).update(projectPayload(data));
  return getProject(id);
}

async function deleteProject(id) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  const numericId = parseInt(id, 10);
  const deleted = await getDb()('projects').where({ id: numericId }).del();
  if (deleted) await resequenceProjects();
  return deleted;
}

async function resequenceProjects() {
  const rows = await getDb()('projects').orderBy('sort_order', 'asc').orderBy('id', 'asc');
  for (let index = 0; index < rows.length; index += 1) {
    const newOrder = index + 1;
    if (rows[index].sort_order !== newOrder) {
      await getDb()('projects').where({ id: rows[index].id }).update({ sort_order: newOrder });
    }
  }
}

function normalizeProject(row) {
  let tags = row.tags;
  if (typeof tags === 'string') {
    try { tags = JSON.parse(tags); } catch (e) { tags = []; }
  }
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    tags: Array.isArray(tags) ? tags : [],
    status: row.status,
    card_size: row.card_size || 'medium',
    image_url: row.image_url || null,
    last_updated: row.last_updated,
    sort_order: row.sort_order,
  };
}

function projectPayload(data) {
  const tags = Array.isArray(data.tags)
    ? data.tags
    : String(data.tags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  return {
    title: data.title,
    description: data.description,
    tags: JSON.stringify(tags),
    status: data.status || 'Live',
    card_size: data.card_size || 'medium',
    image_url: data.image_url || null,
    last_updated: data.last_updated || null,
    sort_order: parseInt(data.sort_order, 10) || 0,
  };
}

function normalizeSkill(row) {
  let items = row.items;
  if (typeof items === 'string') {
    try { items = JSON.parse(items); } catch (e) { items = []; }
  }
  return {
    id: row.id,
    title: row.title,
    label: row.label || row.title,
    icon: row.icon || '•',
    items: Array.isArray(items) ? items : [],
    sort_order: row.sort_order,
  };
}

function skillPayload(data) {
  const items = Array.isArray(data.items)
    ? data.items
    : String(data.items || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  return {
    title: data.title,
    label: data.label || data.title,
    icon: data.icon || '•',
    items: JSON.stringify(items),
    sort_order: parseInt(data.sort_order, 10) || 0,
  };
}

async function getSkillCategories() {
  if (!(await isDbReady())) return [];
  const rows = await getDb()('skill_categories').orderBy('sort_order', 'asc').orderBy('id', 'asc');
  return rows.map(normalizeSkill);
}

async function getSkillCategory(id) {
  if (!(await isDbReady())) return null;
  const row = await getDb()('skill_categories').where({ id }).first();
  return row ? normalizeSkill(row) : null;
}

async function createSkillCategory(data) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  const [id] = await getDb()('skill_categories').insert(skillPayload(data));
  return getSkillCategory(id);
}

async function updateSkillCategory(id, data) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  await getDb()('skill_categories').where({ id }).update(skillPayload(data));
  return getSkillCategory(id);
}

async function deleteSkillCategory(id) {
  if (!(await isDbReady())) throw new Error('Database is not configured');
  return getDb()('skill_categories').where({ id }).del();
}

module.exports = {
  getDb,
  hasDbConfig,
  isDbReady,
  getSetting,
  setSetting,
  getActiveTheme,
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getSkillCategories,
  getSkillCategory,
  createSkillCategory,
  updateSkillCategory,
  deleteSkillCategory,
};
