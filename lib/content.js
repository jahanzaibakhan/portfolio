const staticContent = require('../data/content');
const projects = require('./projects');
const skills = require('./skills');

async function loadContent() {
  try {
    const projectList = await projects.getProjects();
    const skillCategories = await skills.getSkillCategories();
    const useProjects = projectList.length > 0;
    const useSkills = skillCategories.length > 0;

    return {
      ...staticContent,
      projects: useProjects ? projectList : staticContent.projects,
      skills: useSkills ? skills.toClassicSkills(skillCategories) : staticContent.skills,
      bento: {
        ...staticContent.bento,
        skills: useSkills ? skills.toBentoSkills(skillCategories) : staticContent.bento.skills,
      },
    };
  } catch (err) {
    console.warn('[content] using static fallback:', err.message);
    return { ...staticContent };
  }
}

module.exports = { loadContent, staticContent };
