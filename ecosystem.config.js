const APP_ROOT = '/home/REDACTED/bgnzrfprmq/public_html';

module.exports = {
  apps: [
    {
      name: 'portfolio',
      script: 'server.js',
      cwd: APP_ROOT,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 20,
      min_uptime: '5s',
      max_memory_restart: '200M',
      time: true,
      env: {
        NODE_ENV: 'production',
        PORT: 3070,
        HOST: '127.0.0.1',
        DB_HOST: 'localhost',
        DB_PORT: 3306,
        DB_USER: 'bgnzrfprmq',
        DB_NAME: 'bgnzrfprmq',
      },
    },
  ],
};
