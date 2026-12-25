const fs = require('node:fs');

fs.mkdirSync('dist', { recursive: true });
fs.copyFileSync('add.js', 'dist/add.js');
console.log('Build done: dist/add.js');
