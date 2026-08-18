const express = require('express');
const { requireAuth, verifyAdmin, ADMIN_BASE } = require('../lib/auth');
const db = require('../lib/db');
const projects = require('../lib/projects');
const skills = require('../lib/skills');
const { projectImageUpload, parseProjectBody } = require('../lib/project-upload');

const router = express.Router();

async function renderDashboard(req, res, message) {
  const activeTheme = await db.getActiveTheme();
  const projectList = await projects.getProjects();
  const skillList = await skills.getSkillCategories();
  res.render('admin/dashboard', {
    adminBase: ADMIN_BASE,
    activeTheme,
    projectCount: projectList.length,
    skillCount: skillList.length,
    message: message || req.query.message || null,
  });
}

router.get('/', async (req, res) => {
  if (req.session && req.session.admin) {
    return renderDashboard(req, res);
  }
  res.render('admin/login', { adminBase: ADMIN_BASE, error: null });
});

router.post('/', express.urlencoded({ extended: false }), async (req, res) => {
  try {
    const ok = await verifyAdmin(req.body.username, req.body.password);
    if (!ok) {
      return res.render('admin/login', {
        adminBase: ADMIN_BASE,
        error: 'Invalid username or password',
      });
    }
    req.session.admin = true;
    req.session.adminUser = req.body.username;
    return req.session.save((err) => {
      if (err) {
        console.error(err);
        return res.render('admin/login', {
          adminBase: ADMIN_BASE,
          error: 'Session error. Try again.',
        });
      }
      return res.redirect(ADMIN_BASE);
    });
  } catch (err) {
    console.error(err);
    return res.render('admin/login', {
      adminBase: ADMIN_BASE,
      error: 'Sign-in failed. Try again.',
    });
  }
});

router.post('/logout', requireAuth, (req, res) => {
  req.session.destroy(() => res.redirect(ADMIN_BASE));
});

router.post('/theme', requireAuth, async (req, res) => {
  try {
    const theme = req.body.theme === 'bento' ? 'bento' : 'classic';
    await db.setSetting('active_theme', theme);
    res.redirect(`${ADMIN_BASE}?message=Theme+updated`);
  } catch (err) {
    console.error(err);
    res.redirect(`${ADMIN_BASE}?message=Could+not+save+theme`);
  }
});

router.get('/projects', requireAuth, async (req, res) => {
  const projectList = await projects.getProjects();
  res.render('admin/projects/index', {
    adminBase: ADMIN_BASE,
    projects: projectList,
    message: req.query.message || null,
  });
});

router.get('/projects/new', requireAuth, (req, res) => {
  res.render('admin/projects/form', { adminBase: ADMIN_BASE, project: null, error: null });
});

router.get('/projects/:id/edit', requireAuth, async (req, res) => {
  const project = await projects.getProject(req.params.id);
  if (!project) return res.status(404).send('Not found');
  res.render('admin/projects/form', { adminBase: ADMIN_BASE, project, error: null });
});

router.post('/projects', requireAuth, (req, res) => {
  projectImageUpload(req, res, async (err) => {
    if (err) {
      return res.render('admin/projects/form', {
        adminBase: ADMIN_BASE,
        project: req.body,
        error: err.message,
      });
    }
    try {
      const payload = parseProjectBody(req.body, req.file, null);
      await projects.createProject(payload);
      res.redirect(`${ADMIN_BASE}/projects?message=Project+created`);
    } catch (saveErr) {
      res.render('admin/projects/form', {
        adminBase: ADMIN_BASE,
        project: req.body,
        error: saveErr.message,
      });
    }
  });
});

router.post('/projects/:id', requireAuth, (req, res) => {
  projectImageUpload(req, res, async (err) => {
    if (err) {
      const project = { ...req.body, id: req.params.id };
      return res.render('admin/projects/form', {
        adminBase: ADMIN_BASE,
        project,
        error: err.message,
      });
    }
    try {
      const existing = await projects.getProject(req.params.id);
      const payload = parseProjectBody(req.body, req.file, existing);
      await projects.updateProject(req.params.id, payload);
      res.redirect(`${ADMIN_BASE}/projects?message=Project+updated`);
    } catch (saveErr) {
      const project = { ...req.body, id: req.params.id };
      res.render('admin/projects/form', {
        adminBase: ADMIN_BASE,
        project,
        error: saveErr.message,
      });
    }
  });
});

router.post('/projects/:id/delete', requireAuth, async (req, res) => {
  try {
    const existing = await projects.getProject(req.params.id);
    await projects.deleteProject(req.params.id);
    if (existing?.image_url) {
      const { deleteProjectImage } = require('../lib/project-image');
      deleteProjectImage(existing.image_url);
    }
    res.redirect(`${ADMIN_BASE}/projects?message=Project+deleted`);
  } catch (err) {
    res.redirect(`${ADMIN_BASE}/projects?message=Could+not+delete+project`);
  }
});

router.get('/skills', requireAuth, async (req, res) => {
  const skillList = await skills.getSkillCategories();
  res.render('admin/skills/index', {
    adminBase: ADMIN_BASE,
    skills: skillList,
    message: req.query.message || null,
  });
});

router.get('/skills/new', requireAuth, (req, res) => {
  res.render('admin/skills/form', { adminBase: ADMIN_BASE, skill: null, error: null });
});

router.get('/skills/:id/edit', requireAuth, async (req, res) => {
  const skill = await skills.getSkillCategory(req.params.id);
  if (!skill) return res.status(404).send('Not found');
  res.render('admin/skills/form', { adminBase: ADMIN_BASE, skill, error: null });
});

router.post('/skills', requireAuth, express.urlencoded({ extended: false }), async (req, res) => {
  try {
    await skills.createSkillCategory(req.body);
    res.redirect(`${ADMIN_BASE}/skills?message=Skill+category+created`);
  } catch (err) {
    res.render('admin/skills/form', {
      adminBase: ADMIN_BASE,
      skill: req.body,
      error: err.message,
    });
  }
});

router.post('/skills/:id', requireAuth, express.urlencoded({ extended: false }), async (req, res) => {
  try {
    await skills.updateSkillCategory(req.params.id, req.body);
    res.redirect(`${ADMIN_BASE}/skills?message=Skill+category+updated`);
  } catch (err) {
    const skill = { ...req.body, id: req.params.id };
    res.render('admin/skills/form', { adminBase: ADMIN_BASE, skill, error: err.message });
  }
});

router.post('/skills/:id/delete', requireAuth, async (req, res) => {
  try {
    await skills.deleteSkillCategory(req.params.id);
    res.redirect(`${ADMIN_BASE}/skills?message=Skill+category+deleted`);
  } catch (err) {
    res.redirect(`${ADMIN_BASE}/skills?message=Could+not+delete+skill+category`);
  }
});

module.exports = router;
