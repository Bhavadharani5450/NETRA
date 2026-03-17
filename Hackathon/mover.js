const fs = require('fs');
const path = require('path');

const dirs = ['frontend', 'backend'];
dirs.forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d);
});

const moves = [
  { from: 'index.html', to: 'frontend/index.html' },
  { from: 'style.css', to: 'frontend/style.css' },
  { from: 'app.js', to: 'frontend/app.js' },
  { from: 'server.js', to: 'backend/server.js' },
  { from: '.env', to: 'backend/.env' }
];

moves.forEach(m => {
  if (fs.existsSync(m.from)) {
    fs.renameSync(m.from, m.to);
    console.log(`Moved ${m.from} to ${m.to}`);
  }
});
