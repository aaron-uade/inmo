const fs = require('fs');
const path = require('path');

const projectRoot = 'C:\\Users\\usuario\\Desktop\\proyectos\\inmo';
const dirs = [
  'src\\components',
  'src\\pages',
  'src\\styles',
  'src\\constants',
  'src\\types',
  'src\\hooks',
  'src\\utils'
];

dirs.forEach(dir => {
  const fullPath = path.join(projectRoot, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created: ${dir}`);
  }
});

console.log('\n✓ All directories created successfully!');
