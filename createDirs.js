const fs = require('fs');
const path = require('path');

try {
  const projectRoot = 'C:\\Users\\usuario\\Desktop\\proyectos\\inmo';

  // Create directories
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
    const fullPath = path.join(projectRoot, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });

  console.log('✓ Directories created');
  process.exit(0);
} catch (error) {
  console.error('✗ Error:', error.message);
  process.exit(1);
}
