## 📋 PROJECT RESTRUCTURING - COMPLETE STEP-BY-STEP GUIDE

This guide will help you reorganize your project into a professional JavaScript structure.

---

## ⚡ QUICK START

### Option 1: Automated (Windows)
```bash
RESTRUCTURE_STEP1.bat
```

### Option 2: Automated (macOS/Linux)
```bash
bash restructure.sh
```

### Option 3: Manual
```bash
mkdir -p src/components/Sections
mkdir -p src/constants
mkdir -p src/types
mkdir -p src/hooks
mkdir -p src/styles
mkdir -p public
```

---

## 📁 STEP-BY-STEP FILE MOVEMENT

### Step 1: Create Folders
Create the following folder structure (use one method from Quick Start above):

```
src/
├── components/
│   ├── Sections/
├── constants/
├── types/
├── hooks/
└── styles/
```

---

### Step 2: Move Constants Files

**From Root → To `src/constants/`**

1. Cut `colors.ts` from root
2. Paste into `src/constants/colors.ts`
3. Create new file: `src/constants/index.ts`
   - Copy content from `COMPLETE_RESTRUCTURED_FILES.md` → Section "4. src/constants/index.ts"

---

### Step 3: Move Type Files

**From Root → To `src/types/`**

1. Cut `Property.ts` from root
2. Paste into `src/types/Property.ts`
3. Create new file: `src/types/index.ts`
   - Copy content from `COMPLETE_RESTRUCTURED_FILES.md` → Section "2. src/types/index.ts"

---

### Step 4: Move Hook Files

**From Root → To `src/hooks/`**

1. Cut `useProperties.ts` from root
2. Paste into `src/hooks/useProperties.ts`
3. **UPDATE IMPORTS** in `useProperties.ts`:
   - OLD: `import { Property, Testimonial } from './Property';`
   - NEW: `import type { Property, Testimonial } from '../types';`

---

### Step 5: Move Base Components

**From Root → To `src/components/`**

1. Cut `Navbar.tsx` from root
2. Paste into `src/components/Navbar.tsx`
3. **UPDATE IMPORTS** in `Navbar.tsx`:
   - OLD: `import { COLORS } from '../colors';`
   - NEW: `import { COLORS } from '../constants';`

4. Cut `Footer.tsx` from root
5. Paste into `src/components/Footer.tsx`
6. **UPDATE IMPORTS** in `Footer.tsx`:
   - OLD: `import { COLORS } from '../colors';`
   - NEW: `import { COLORS } from '../constants';`

7. Create new file: `src/components/index.ts`
   - Copy content from `COMPLETE_RESTRUCTURED_FILES.md` → Section "8. src/components/index.ts"

---

### Step 6: Move Section Components

**From Root → To `src/components/Sections/`**

**6.1 HeroSection.tsx**
- Cut from root, paste into `src/components/Sections/HeroSection.tsx`
- **UPDATE IMPORTS**:
  - OLD: `import { COLORS } from '../colors';`
  - NEW: `import { COLORS } from '../../constants';`

**6.2 FeaturedProperties.tsx**
- Cut from root, paste into `src/components/Sections/FeaturedProperties.tsx`
- **UPDATE IMPORTS**:
  - OLD: `import { useProperties } from '../useProperties';`
  - NEW: `import { useProperties } from '../../hooks/useProperties';`
  - OLD: `import { PropertyCard } from '../PropertyCard';`
  - NEW: `import { PropertyCard } from './PropertyCard';`
  - OLD: `import { COLORS } from '../colors';`
  - NEW: `import { COLORS } from '../../constants';`

**6.3 PropertyCard.tsx**
- Cut from root, paste into `src/components/Sections/PropertyCard.tsx`
- **UPDATE IMPORTS**:
  - OLD: `import { Property } from '../Property';`
  - NEW: `import type { Property } from '../../types';`
  - OLD: `import { COLORS } from '../colors';`
  - NEW: `import { COLORS } from '../../constants';`

**6.4 Testimonials.tsx**
- Cut from root, paste into `src/components/Sections/Testimonials.tsx`
- **UPDATE IMPORTS**:
  - OLD: `import { useTestimonials } from '../useProperties';`
  - NEW: `import { useTestimonials } from '../../hooks/useProperties';`
  - OLD: `import { COLORS } from '../colors';`
  - NEW: `import { COLORS } from '../../constants';`

**6.5 CTASection.tsx**
- Cut from root, paste into `src/components/Sections/CTASection.tsx`
- **UPDATE IMPORTS**:
  - OLD: `import { COLORS } from '../colors';`
  - NEW: `import { COLORS } from '../../constants';`

**6.6 Create Barrel Export**
- Create new file: `src/components/Sections/index.ts`
- Copy content from `COMPLETE_RESTRUCTURED_FILES.md` → Section "14. src/components/Sections/index.ts"

---

### Step 7: Move Styling Files

**From Root → To `src/styles/`**

1. Cut `index.css` from root
2. Paste into `src/styles/index.css`

---

### Step 8: Move Root Application Files

**From Root → To `src/`**

**8.1 App.tsx**
- Cut from root, paste into `src/App.tsx`
- **UPDATE IMPORTS**:
  ```typescript
  import './styles/index.css';
  import { Navbar, Footer } from './components';
  import {
    HeroSection,
    FeaturedProperties,
    Testimonials,
    CTASection,
  } from './components/Sections';
  ```

**8.2 main.tsx**
- Cut from root, paste into `src/main.tsx`
- **UPDATE IMPORTS** (should stay the same):
  ```typescript
  import React from 'react';
  import ReactDOM from 'react-dom/client';
  import App from './App';
  ```

---

### Step 9: Update Configuration Files

**index.html (stays in root but update script src)**

Change:
```html
<script type="module" src="/main.tsx"></script>
```

To:
```html
<script type="module" src="/src/main.tsx"></script>
```

---

### Step 10: Update vite.config.ts

If needed, update the entry point:

```typescript
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
```

---

## ✅ VERIFICATION CHECKLIST

After moving all files, verify:

- [ ] All folder structure created
- [ ] All files moved to correct locations
- [ ] All imports updated in each file
- [ ] Barrel exports (index.ts) created for:
  - `src/components/index.ts`
  - `src/components/Sections/index.ts`
  - `src/constants/index.ts`
  - `src/types/index.ts`
- [ ] No old files remain in root (except config files)
- [ ] index.html updated with script src

---

## 🧪 TEST RESTRUCTURING

### Step 1: Install Dependencies (if not already done)
```bash
npm install
```

### Step 2: Start Dev Server
```bash
npm run dev
```

### Step 3: Check Browser
- Open http://localhost:3000
- Verify landing page loads
- Check browser console for errors

### Step 4: Check TypeScript
```bash
npx tsc --noEmit
```

Should show NO errors if all imports are correct.

### Step 5: Build for Production
```bash
npm run build
```

Should complete without errors.

---

## 🔍 IMPORT VERIFICATION GUIDE

### Correct Import Examples

✅ **From `src/components/Navbar.tsx`:**
```typescript
import { COLORS } from '../constants';
```

✅ **From `src/components/Sections/HeroSection.tsx`:**
```typescript
import { COLORS } from '../../constants';
import type { Property } from '../../types';
```

✅ **From `src/App.tsx`:**
```typescript
import './styles/index.css';
import { Navbar, Footer } from './components';
import { HeroSection, FeaturedProperties } from './components/Sections';
```

✅ **From `src/components/index.ts` (Barrel Export):**
```typescript
export { Navbar } from './Navbar';
export { Footer } from './Footer';
```

---

## 🚨 COMMON MISTAKES TO AVOID

❌ **WRONG:**
```typescript
import { COLORS } from '../colors';  // Can't find colors at that path
```

✅ **RIGHT:**
```typescript
import { COLORS } from '../constants';  // Or use barrel export
import { COLORS } from '../constants/colors';  // Direct import
```

---

❌ **WRONG:**
```typescript
import { HeroSection } from './components/HeroSection';  // Wrong path
```

✅ **RIGHT:**
```typescript
import { HeroSection } from './components/Sections/HeroSection';
import { HeroSection } from './components/Sections';  // Using barrel export
```

---

❌ **WRONG:**
```typescript
import { Navbar } from './Navbar';  // When in App.tsx (root level)
```

✅ **RIGHT:**
```typescript
import { Navbar } from './components';  // Using barrel export
import { Navbar } from './components/Navbar';  // Direct import
```

---

## 📋 FINAL PROJECT STRUCTURE

After completing all steps:

```
inmo/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── index.ts ✓
│   │   └── Sections/
│   │       ├── HeroSection.tsx
│   │       ├── FeaturedProperties.tsx
│   │       ├── PropertyCard.tsx
│   │       ├── Testimonials.tsx
│   │       ├── CTASection.tsx
│   │       └── index.ts ✓
│   │
│   ├── constants/
│   │   ├── colors.ts
│   │   └── index.ts ✓
│   │
│   ├── types/
│   │   ├── Property.ts
│   │   └── index.ts ✓
│   │
│   ├── hooks/
│   │   └── useProperties.ts
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── App.tsx ✓
│   └── main.tsx ✓
│
├── public/
│
├── index.html ✓
├── tailwind.config.ts
├── vite.config.ts ✓
├── tsconfig.json
├── package.json
└── ...other configs...
```

---

## 🎯 ADVANTAGES OF THIS STRUCTURE

✅ **Better Organization** - Files grouped by purpose
✅ **Scalability** - Easy to add new components/features
✅ **Maintainability** - Clear folder structure
✅ **Import Clarity** - Barrel exports simplify imports
✅ **Standards Compliant** - Follows JS/React conventions
✅ **Type Safety** - Proper TypeScript organization
✅ **Easier Debugging** - Logical file separation

---

## 💡 NEXT STEPS

After restructuring:

1. ✅ Run `npm run dev` to verify
2. ✅ Commit changes: `git add . && git commit -m "refactor: restructure project into standard JS structure"`
3. ✅ Continue development with new structure
4. ✅ Add more features with clear folder organization

---

## 🚀 READY TO RESTRUCTURE?

1. Run one of the setup scripts (RESTRUCTURE_STEP1.bat or restructure.sh)
2. Follow the step-by-step guide above
3. Copy file contents from COMPLETE_RESTRUCTURED_FILES.md
4. Run verification tests
5. Start development!

**Happy restructuring! 🎉**
