module.exports = {
  site: {
    name: 'Jahanzaib Khan',
    title: 'Cloud / DevOps / Site Reliability Engineer — building AI-driven automation for infrastructure operations',
    tagline: 'I keep production infrastructure fast, secure, and self-healing — and I build the AI tools that help me do it.',
    cvPath: '/download/cv',
    cvFileName: 'Jahanzaib_Khan_CV.pdf',
    year: new Date().getFullYear(),
  },

  about: {
    paragraphs: [
      'I\'m a Cloud Engineer II on the Proactive Monitoring team at Cloudways (a DigitalOcean company), based in Karachi, Pakistan, with 3+ years of experience across cloud infrastructure, incident response, and — increasingly — AI-assisted tooling. I started in front-end development (WordPress) before moving fully into cloud/DevOps.',
      'Day to day I manage production WordPress, Magento, and Node.js infrastructure: Linux, Nginx, Apache, MySQL/MariaDB, Cloudflare, Redis, Imunify360. What I care about most right now is building AI-powered internal tooling — Node.js apps wired into the Claude API and agentic tool-use workflows — that automate the repetitive parts of ops work (RCA drafting, ticket formatting, server diagnostics) so engineers can focus on harder problems.',
    ],
  },

  skills: [
    {
      title: 'Cloud & Infrastructure',
      items: [
        'Linux System Administration',
        'Nginx',
        'Apache2',
        'MySQL/MariaDB',
        'Cloudflare',
        'AWS EC2',
        'DigitalOcean',
        'Imunify360',
        'Redis',
        'OpenSearch',
      ],
    },
    {
      title: 'AI & Automation',
      items: [
        'Anthropic Claude API',
        'OpenAI API',
        'Agentic Tool-Use / MCP Workflows',
        'Cursor AI-assisted development',
        'Prompt Engineering',
      ],
    },
    {
      title: 'Development',
      items: [
        'Node.js',
        'Express',
        'EJS',
        'Knex.js',
        'PM2',
        'REST APIs',
        'Git/GitHub',
      ],
    },
    {
      title: 'Ops & Monitoring',
      items: [
        'Proactive Monitoring',
        'Root Cause Analysis',
        'OpsGenie',
        'Zendesk',
        'SLA Alerting',
        'Site Optimization',
      ],
    },
    {
      title: 'Web Platforms',
      items: [
        'WordPress',
        'WooCommerce',
        'HTML/CSS/JS',
        'PHP',
      ],
    },
  ],

  projects: [
    {
      title: 'AI Rephrasing & Ticket-Formatting Tool',
      description: 'Node.js app integrated with the Claude API, with a sidebar of fixed tabs for rephrasing Slack messages and emails into professional tone, plus a customer-facing ticket formatter, and dynamic custom tabs for other repeatable text tasks.',
      tags: ['Node.js', 'Claude API', 'Express', 'EJS'],
      status: 'Internal Tool',
    },
    {
      title: 'Agentic Server-Diagnostics App',
      description: 'Extending an MCP-based tool-use setup into a standalone agentic Node.js application that lets me query and diagnose live Cloudways servers directly through natural-language, tool-calling loops instead of manual SSH investigation.',
      tags: ['Node.js', 'MCP', 'Agentic AI', 'Tool-Use'],
      status: 'In Progress',
    },
    {
      title: 'RCA & Ticket Generator',
      description: 'Integrates OpsGenie CSV exports with Zendesk and the Anthropic Claude API to auto-draft root-cause-analysis tickets from raw incident data, standardizing RCA quality and cutting drafting time.',
      tags: ['Node.js', 'Claude API', 'Zendesk API', 'Knex', 'MySQL'],
      status: 'Internal Tool',
    },
    {
      title: 'Zendesk Reporting Dashboard',
      description: 'Per-engineer ticket tracking and reporting dashboard synced from Zendesk via incremental export, with weekly/monthly rollups for team visibility.',
      tags: ['Node.js', 'Express', 'Knex', 'MariaDB', 'Zendesk API'],
      status: 'Internal Tool',
    },
    {
      title: 'Cloud Status-Page Slack Bot',
      description: 'Polls status pages for DigitalOcean, Vultr, Linode, AWS, and GCP on a cron schedule and posts deduplicated incident alerts to Slack via Block Kit, so the team knows about upstream provider issues before customers report them.',
      tags: ['Node.js', 'node-cron', 'MariaDB', 'Slack Block Kit'],
      status: 'Internal Tool',
    },
    {
      title: 'DevLog',
      description: 'Personal incident-tracking and promotion-evidence app: logs daily incidents, screenshots, and outcomes, and generates monthly/quarterly summary reports.',
      tags: ['Node.js', 'Express', 'EJS', 'MySQL/Knex', 'PM2', 'bcrypt auth'],
      status: 'Personal',
    },
    {
      title: 'OpsGenie-to-Slack SLA Alerting Pipeline',
      description: 'Rebuilt alerting integration with tiered notification logic (Premium/Advanced/invoice-value based) to reduce alert noise and improve on-call accuracy.',
      tags: ['OpsGenie', 'Slack', 'Automation'],
      status: 'Internal Tool',
    },
  ],

  contact: {
    heading: "Let's talk",
    subtext: 'Open to Cloud/DevOps/SRE opportunities — reach out below.',
    whatsapp: 'https://wa.me/923339232822',
    email: 'mailto:jhanzaibkhan@hotmail.com',
    emailDisplay: 'jhanzaibkhan@hotmail.com',
    linkedin: 'https://linkedin.com/in/jahanzaib-khan-2b03944b',
  },

  bento: {
    heroTitle: 'Cloud / DevOps / Site Reliability Engineer',
    availability: 'Available for opportunities',
    about: 'Cloud Engineer II on the Proactive Monitoring team at Cloudways (a DigitalOcean company), based in Karachi, Pakistan, with 3+ years across cloud infrastructure, incident response, and AI-assisted tooling. Started in front-end development (WordPress) before moving fully into cloud/DevOps — managing production WordPress, Magento, and Node.js infrastructure across Linux, Nginx, Apache, MySQL/MariaDB, Cloudflare, Redis, and Imunify360. Now focused on building AI-powered internal tooling — Node.js apps wired into the Claude API and agentic tool-use workflows — to automate RCA drafting, ticket formatting, and server diagnostics.',
    currentlyBuilding: {
      title: 'Agentic Server-Diagnostics App',
      description: 'Extending an MCP-based tool-use setup into a standalone agentic Node.js app that lets me query and diagnose live Cloudways servers through natural-language, tool-calling loops instead of manual SSH investigation.',
      status: 'In Progress',
    },
    skills: [
      { id: 'cloud', label: 'Cloud & Infra', icon: '☁️', items: ['Linux', 'Nginx', 'Apache2', 'MySQL/MariaDB', 'Cloudflare', 'AWS EC2', 'DigitalOcean', 'Imunify360', 'Redis', 'OpenSearch'] },
      { id: 'ai', label: 'AI & Automation', icon: '🤖', items: ['Anthropic Claude API', 'OpenAI API', 'Agentic/MCP Workflows', 'Cursor AI', 'Prompt Engineering'] },
      { id: 'dev', label: 'Development', icon: '⚡', items: ['Node.js', 'Express', 'EJS', 'Knex.js', 'PM2', 'REST APIs', 'Git'] },
      { id: 'ops', label: 'Monitoring & Ops', icon: '📊', items: ['Proactive Monitoring', 'RCA', 'OpsGenie', 'Zendesk', 'SLA Alerting', 'Site Optimization'] },
    ],
  },

  resume: {
    headline: 'Cloud Engineer II | DevOps / SRE / AI Automation',
    location: 'Karachi, Pakistan',
    summary: [
      'Cloud Engineer with 3+ years managing production infrastructure and building AI-powered internal tooling. I keep WordPress, Magento, and Node.js stacks fast, secure, and observable — and automate the repetitive ops work so engineers can focus on harder problems.',
      'Core expertise: Linux hosting stacks, proactive monitoring, incident response, Claude API integrations, and agentic tool-use workflows for RCA and diagnostics.',
      'Philosophy: Ship practical automation that survives production — not demos that look good in a slide deck.',
    ],
    skills: [
      {
        label: 'Cloud & Infrastructure',
        items: 'Linux, Nginx, Apache2, MySQL/MariaDB, Cloudflare, AWS EC2, DigitalOcean, Imunify360, Redis, OpenSearch',
      },
      {
        label: 'AI & Automation',
        items: 'Anthropic Claude API, OpenAI API, Agentic Tool-Use / MCP Workflows, Cursor AI-assisted development, Prompt Engineering',
      },
      {
        label: 'Development',
        items: 'Node.js, Express, EJS, Knex.js, PM2, REST APIs, Git/GitHub',
      },
      {
        label: 'Ops & Monitoring',
        items: 'Proactive Monitoring, Root Cause Analysis, OpsGenie, Zendesk, SLA Alerting, Site Optimization',
      },
      {
        label: 'Web Platforms',
        items: 'WordPress, WooCommerce, HTML/CSS/JS, PHP',
      },
    ],
    experience: [
      {
        company: 'Cloudways (DigitalOcean)',
        roles: [
          {
            title: 'Cloud Engineer II — Proactive Monitoring',
            period: '2022 – Present',
            location: 'Karachi, Pakistan',
            intro: 'Manage production WordPress, Magento, and Node.js infrastructure while building AI-assisted internal tools for the monitoring team.',
            highlights: [
              {
                title: 'AI Rephrasing & Ticket-Formatting Tool',
                bullets: [
                  'Node.js + Claude API app with fixed and custom tabs for Slack/email rephrasing and customer ticket formatting',
                  'Standardized professional tone across support communications and cut manual rewrite time',
                ],
              },
              {
                title: 'RCA & Ticket Generator',
                bullets: [
                  'Integrates OpsGenie CSV exports with Zendesk and Claude to auto-draft RCA tickets from incident data',
                  'Improved RCA consistency and reduced drafting time for on-call engineers',
                ],
              },
              {
                title: 'OpsGenie-to-Slack SLA Alerting Pipeline',
                bullets: [
                  'Rebuilt tiered alerting (Premium/Advanced/invoice-value based) to reduce noise and improve on-call accuracy',
                  'Better signal-to-noise for proactive monitoring and faster incident triage',
                ],
              },
              {
                title: 'Cloud Status-Page Slack Bot',
                bullets: [
                  'Cron-driven polling of DigitalOcean, Vultr, Linode, AWS, and GCP status pages with deduplicated Slack Block Kit alerts',
                  'Surfaces upstream provider incidents before customers report them',
                ],
              },
              {
                title: 'Agentic Server-Diagnostics App (In Progress)',
                bullets: [
                  'Extending MCP tool-use into a standalone Node.js agent for natural-language server diagnostics on Cloudways infrastructure',
                  'Replacing repetitive manual SSH investigation with tool-calling loops',
                ],
              },
            ],
          },
        ],
      },
      {
        company: 'Freelance & Agency Work',
        roles: [
          {
            title: 'Front-End / Web Developer',
            period: '2019 – 2022',
            location: 'Karachi, Pakistan',
            intro: 'Built and maintained client sites on WordPress, Shopify, and Wix before transitioning fully into cloud and DevOps.',
            bullets: [
              'Delivered responsive storefronts and marketing sites with performance and SEO focus',
              'Managed hosting, DNS, and basic server troubleshooting for small-business clients',
              'Foundation in HTML/CSS/JS and PHP that now supports full-stack ops work',
            ],
          },
        ],
      },
    ],
    projects: [
      'Zendesk Reporting Dashboard — per-engineer ticket tracking with weekly/monthly rollups synced via incremental export',
      'DevLog — personal incident-tracking app with monthly/quarterly promotion-evidence reports',
    ],
    achievements: [
      'Built 6+ production Node.js internal tools for monitoring, RCA, alerting, and support workflows',
      'Reduced alert noise through tiered OpsGenie-to-Slack SLA logic',
      'Automated RCA drafting from raw incident exports, standardizing post-incident quality',
      'Proactive upstream status monitoring across major cloud providers',
      '3+ years managing Linux hosting stacks at scale on Cloudways infrastructure',
    ],
  },
};
