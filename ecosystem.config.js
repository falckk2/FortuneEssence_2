module.exports = {
  apps: [{
    name: 'fortune-essence',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/fortune-essence',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/pm2/fortune-essence-error.log',
    out_file: '/var/log/pm2/fortune-essence-out.log',
    log_file: '/var/log/pm2/fortune-essence.log',
    time: true,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};
