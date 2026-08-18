const path = require('path');
const db = require('./db');
const { readJsonFile, writeJsonFile } = require('./data-file');
const staticContent = require('../data/content');

const FILE = path.join(__dirname, '../data/skills.json');

function defaultSkills() {
  const bentoSkills = staticContent.bento.skills || [];
  return staticContent.skills.map((group, index) => {
    const bento = bentoSkills[index] || {};
    return {
      id: index + 1,
      title: group.title,
      label: bento.label || group.title,
      icon: bento.icon || '•',
      items: group.items || [],
      sort_order: index + 1,
    };
  });
}

function readFileSkills() {
  return readJsonFile(FILE, defaultSkills);
}

function writeFileSkills(list) {
  writeJsonFile(FILE, list);
}

function parseItems(items) {
  if (Array.isArray(items)) return items;
  return String(items || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildSkill(data, id) {
  return {
    id,
    title: data.title,
    label: data.label || data.title,
    icon: data.icon || '•',
    items: parseItems(data.items),
    sort_order: parseInt(data.sort_order, 10) || 0,
  };
}

function sortSkills(list) {
  return [...list].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
}

async function getSkillCategories() {
  if (await db.isDbReady()) {
    try {
      const rows = await db.getSkillCategories();
      if (rows.length) return rows;
    } catch (err) {
      console.warn('[skills] DB read failed, using file store:', err.message);
    }
  }
  return sortSkills(readFileSkills());
}

async function getSkillCategory(id) {
  if (await db.isDbReady()) {
    try {
      const skill = await db.getSkillCategory(id);
      if (skill) return skill;
    } catch (err) {
      console.warn('[skills] DB read failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  return readFileSkills().find((skill) => skill.id === numericId) || null;
}

async function createSkillCategory(data) {
  if (await db.isDbReady()) {
    try {
      return await db.createSkillCategory(data);
    } catch (err) {
      console.warn('[skills] DB write failed, using file store:', err.message);
    }
  }
  const list = readFileSkills();
  const id = list.reduce((max, skill) => Math.max(max, skill.id), 0) + 1;
  const skill = buildSkill(data, id);
  list.push(skill);
  writeFileSkills(list);
  return skill;
}

async function updateSkillCategory(id, data) {
  if (await db.isDbReady()) {
    try {
      return await db.updateSkillCategory(id, data);
    } catch (err) {
      console.warn('[skills] DB write failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  const list = readFileSkills();
  const index = list.findIndex((skill) => skill.id === numericId);
  if (index === -1) throw new Error('Skill category not found');
  list[index] = buildSkill({ ...list[index], ...data }, numericId);
  writeFileSkills(list);
  return list[index];
}

async function deleteSkillCategory(id) {
  if (await db.isDbReady()) {
    try {
      return await db.deleteSkillCategory(id);
    } catch (err) {
      console.warn('[skills] DB write failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  const list = readFileSkills().filter((skill) => skill.id !== numericId);
  writeFileSkills(list);
  return 1;
}

function toClassicSkills(categories) {
  return categories.map(({ title, items }) => ({ title, items }));
}

function toBentoSkills(categories) {
  return categories.map(({ id, label, icon, items, title }) => ({
    id: `skill-${id}`,
    label: label || title,
    icon: icon || '•',
    items,
  }));
}

module.exports = {
  getSkillCategories,
  getSkillCategory,
  createSkillCategory,
  updateSkillCategory,
  deleteSkillCategory,
  toClassicSkills,
  toBentoSkills,
};
