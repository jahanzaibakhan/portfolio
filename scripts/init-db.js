require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { getDb, setSetting } = require('../lib/db');
const staticContent = require('../data/content');

const SEED_PROJECTS = [
  {
    title: 'AI Rephrasing & Ticket-Formatting Tool',
    description: 'Node.js + Claude API app with fixed sidebar tabs for Slack/email rephrasing and customer-ticket formatting, plus dynamic custom tabs.',
    tags: ['Node.js', 'Claude API', 'Express'],
    status: 'Live',
    card_size: 'large',
    last_updated: 'Jul 2025',
    sort_order: 1,
  },
  {
    title: 'Agentic Server-Diagnostics App',
    description: 'Natural-language tool-calling loop for live server diagnostics via MCP instead of manual SSH investigation.',
    tags: ['Node.js', 'MCP', 'Agentic AI'],
    status: 'In Progress',
    card_size: 'large',
    last_updated: 'Aug 2025',
    sort_order: 2,
  },
  {
    title: 'RCA & Ticket Generator',
    description: 'OpsGenie CSV + Zendesk + Claude API to auto-draft root-cause-analysis tickets from incident data.',
    tags: ['Node.js', 'Claude API', 'Zendesk API', 'Knex/MySQL'],
    status: 'Live',
    card_size: 'large',
    last_updated: 'Jun 2025',
    sort_order: 3,
  },
  {
    title: 'Zendesk Reporting Dashboard',
    description: 'Per-engineer ticket tracking synced via incremental export, with weekly/monthly rollups.',
    tags: ['Node.js', 'Express', 'Knex', 'MariaDB'],
    status: 'Live',
    card_size: 'medium',
    last_updated: 'May 2025',
    sort_order: 4,
  },
  {
    title: 'Cloud Status-Page Slack Bot',
    description: 'Polls DO/Vultr/Linode/AWS/GCP status pages on a cron schedule, posts deduplicated Slack Block Kit alerts.',
    tags: ['Node.js', 'node-cron', 'MariaDB', 'Slack Block Kit'],
    status: 'Live',
    card_size: 'medium',
    last_updated: 'Apr 2025',
    sort_order: 5,
  },
  {
    title: 'DevLog',
    description: 'Personal incident-tracking and promotion-evidence app with monthly/quarterly report generation.',
    tags: ['Node.js', 'Express', 'EJS', 'MySQL/Knex', 'PM2'],
    status: 'Live',
    card_size: 'small',
    last_updated: 'Mar 2025',
    sort_order: 6,
  },
  {
    title: 'OpsGenie-to-Slack SLA Alerting Pipeline',
    description: 'Tiered notification logic (Premium/Advanced/invoice-value based) to cut alert noise and improve on-call accuracy.',
    tags: ['OpsGenie', 'Slack', 'Automation'],
    status: 'Live',
    card_size: 'small',
    last_updated: 'Feb 2025',
    sort_order: 7,
  },
];

async function main() {
  const schema = fs.readFileSync(path.join(__dirname, '../sql/schema.sql'), 'utf8');
  const statements = schema.split(';').map((s) => s.trim()).filter(Boolean);
  for (const statement of statements) {
    await getDb().raw(statement);
  }

  const countRow = await getDb()('projects').count({ c: '*' }).first();
  const count = Number(countRow.c || countRow['count(*)'] || 0);
  if (count === 0) {
    for (const project of SEED_PROJECTS) {
      await getDb()('projects').insert({
        ...project,
        tags: JSON.stringify(project.tags),
      });
    }
    console.log(`Seeded ${SEED_PROJECTS.length} projects`);
  } else {
    console.log(`Projects table already has ${count} rows — skipping seed`);
  }

  await setSetting('active_theme', 'classic');
  console.log('Settings initialized (active_theme=classic)');

  const skillCountRow = await getDb()('skill_categories').count({ c: '*' }).first();
  const skillCount = Number(skillCountRow.c || skillCountRow['count(*)'] || 0);
  if (skillCount === 0) {
    const bentoSkills = staticContent.bento.skills || [];
    const rows = staticContent.skills.map((group, index) => {
      const bento = bentoSkills[index] || {};
      return {
        title: group.title,
        label: bento.label || group.title,
        icon: bento.icon || '•',
        items: JSON.stringify(group.items || []),
        sort_order: index + 1,
      };
    });
    for (const row of rows) {
      await getDb()('skill_categories').insert(row);
    }
    console.log(`Seeded ${rows.length} skill categories`);
  } else {
    console.log(`Skill categories table already has ${skillCount} rows — skipping seed`);
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
