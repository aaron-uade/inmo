const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\usuario\\Desktop\\proyectos\\inmo';
const dirs = [
  'src',
  'src\\components',
  'src\\pages',
  'src\\styles',
  'src\\constants',
  'src\\types',
  'src\\hooks',
  'src\\utils'
];

dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

console.log('✓ All directories created successfully');
