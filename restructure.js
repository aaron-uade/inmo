// Auto-restructuring script - creates src/ folders and moves files with updated imports
import fs from 'fs';
import path from 'path';

const root = process.cwd();

try {
  // 1. Create directory structure
  const dirs = [
    'src',
    'src/components',
    'src/pages',
    'src/styles',
    'src/constants',
    'src/types',
    'src/hooks',
    'src/utils',
  ];

  dirs.forEach(dir => {
    const fullPath = path.join(root, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`✓ Created directory: ${dir}`);
    }
  });

  // 2. Helper to update imports in content
  function updateImports(content, fileType) {
    switch (fileType) {
      case 'component':
        content = content.replace(/from ['"]\.\/colors['"]/g, "from '../constants/colors'");
        content = content.replace(/from ['"]\.\/Property['"]/g, "from '../types/Property'");
        content = content.replace(/from ['"]\.\/useProperties['"]/g, "from '../hooks/useProperties'");
        content = content.replace(/from ['"]\.\/PropertyCard['"]/g, "from './PropertyCard'");
        break;
      case 'featured':
        content = content.replace(/from ['"]\.\/useProperties['"]/g, "from '../hooks/useProperties'");
        content = content.replace(/from ['"]\.\/PropertyCard['"]/g, "from './PropertyCard'");
        content = content.replace(/from ['"]\.\/colors['"]/g, "from '../constants/colors'");
        break;
      case 'testim':
        content = content.replace(/from ['"]\.\/useProperties['"]/g, "from '../hooks/useProperties'");
        content = content.replace(/from ['"]\.\/colors['"]/g, "from '../constants/colors'");
        break;
      case 'app':
        content = content.replace(/from ['"]\.\/index\.css['"]/g, "from './styles/index.css'");
        break;
      case 'hook':
        content = content.replace(/from ['"]\.\/Property['"]/g, "from '../types/Property'");
        break;
    }
    return content;
  }

  // 3. Move files with updated imports
  const fileMoves = [
    { src: 'colors.ts', dest: 'src/constants/colors.ts' },
    { src: 'Property.ts', dest: 'src/types/Property.ts' },
    { src: 'useProperties.ts', dest: 'src/hooks/useProperties.ts', type: 'hook' },
    { src: 'index.css', dest: 'src/styles/index.css' },
    { src: 'Navbar.tsx', dest: 'src/components/Navbar.tsx', type: 'component' },
    { src: 'HeroSection.tsx', dest: 'src/components/HeroSection.tsx', type: 'component' },
    { src: 'PropertyCard.tsx', dest: 'src/components/PropertyCard.tsx', type: 'component' },
    { src: 'FeaturedProperties.tsx', dest: 'src/components/FeaturedProperties.tsx', type: 'featured' },
    { src: 'Testimonials.tsx', dest: 'src/components/Testimonials.tsx', type: 'testim' },
    { src: 'CTASection.tsx', dest: 'src/components/CTASection.tsx', type: 'component' },
    { src: 'Footer.tsx', dest: 'src/components/Footer.tsx', type: 'component' },
    { src: 'App.tsx', dest: 'src/App.tsx', type: 'app' },
    { src: 'main.tsx', dest: 'src/main.tsx' },
  ];

  fileMoves.forEach(({ src, dest, type }) => {
    const srcPath = path.join(root, src);
    const destPath = path.join(root, dest);

    if (fs.existsSync(srcPath)) {
      let content = fs.readFileSync(srcPath, 'utf-8');
      if (type) {
        content = updateImports(content, type);
      }
      fs.writeFileSync(destPath, content, 'utf-8');
      console.log(`✓ Moved: ${src} -> ${dest}`);
    } else {
      console.log(`✗ Not found: ${src}`);
    }
  });

  console.log('\n✓ Restructuring complete!');
  console.log('Next step: npm run build');

} catch (error) {
  console.error('✗ Error:', error.message);
  process.exit(1);
}
