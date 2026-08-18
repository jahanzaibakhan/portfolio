const path = require('path');
const db = require('./db');
const { readJsonFile, writeJsonFile } = require('./data-file');
const staticContent = require('../data/content');

const FILE = path.join(__dirname, '../data/projects.json');

function parseTags(tags) {
  if (Array.isArray(tags)) return tags;
  return String(tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}

function defaultProjects() {
  return staticContent.projects.map((project, index) => ({
    id: index + 1,
    title: project.title,
    description: project.description,
    tags: project.tags || [],
    status: project.status || 'Live',
    card_size: project.card_size || 'medium',
    image_url: project.image_url || null,
    last_updated: project.last_updated || null,
    sort_order: index + 1,
  }));
}

function readFileProjects() {
  return readJsonFile(FILE, defaultProjects);
}

function writeFileProjects(list) {
  writeJsonFile(FILE, list);
}

function buildProject(data, id) {
  return {
    id,
    title: data.title,
    description: data.description,
    tags: parseTags(data.tags),
    status: data.status || 'Live',
    card_size: data.card_size || 'medium',
    image_url: data.image_url || null,
    last_updated: data.last_updated || null,
    sort_order: parseInt(data.sort_order, 10) || 0,
  };
}

function sortProjects(list) {
  return [...list].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
}

function resequenceProjects(list) {
  return sortProjects(list).map((project, index) => ({
    ...project,
    sort_order: index + 1,
  }));
}

async function getProjects() {
  if (await db.isDbReady()) {
    try {
      return await db.getProjects();
    } catch (err) {
      console.warn('[projects] DB read failed, using file store:', err.message);
    }
  }
  return sortProjects(readFileProjects());
}

async function getProject(id) {
  if (await db.isDbReady()) {
    try {
      const project = await db.getProject(id);
      if (project) return project;
    } catch (err) {
      console.warn('[projects] DB read failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  return readFileProjects().find((project) => project.id === numericId) || null;
}

async function createProject(data) {
  if (await db.isDbReady()) {
    try {
      return await db.createProject(data);
    } catch (err) {
      console.warn('[projects] DB write failed, using file store:', err.message);
    }
  }
  const list = readFileProjects();
  const id = list.reduce((max, project) => Math.max(max, project.id), 0) + 1;
  const project = buildProject(data, id);
  list.push(project);
  writeFileProjects(list);
  return project;
}

async function updateProject(id, data) {
  if (await db.isDbReady()) {
    try {
      return await db.updateProject(id, data);
    } catch (err) {
      console.warn('[projects] DB write failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  const list = readFileProjects();
  const index = list.findIndex((project) => project.id === numericId);
  if (index === -1) throw new Error('Project not found');
  list[index] = buildProject({ ...list[index], ...data }, numericId);
  writeFileProjects(list);
  return list[index];
}

async function deleteProject(id) {
  if (await db.isDbReady()) {
    try {
      return await db.deleteProject(id);
    } catch (err) {
      console.warn('[projects] DB write failed, using file store:', err.message);
    }
  }
  const numericId = parseInt(id, 10);
  const list = readFileProjects().filter((project) => project.id !== numericId);
  writeFileProjects(resequenceProjects(list));
  return 1;
}

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
};
