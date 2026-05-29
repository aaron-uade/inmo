# 📋 RESTRUCTURING QUICK REFERENCE CARD

Print or bookmark this for quick reference while restructuring!

---

## 🎯 ONE-PAGE OVERVIEW

### Current Problem
- ❌ All files in root directory
- ❌ Import paths using `../`
- ❌ No clear organization
- ❌ Import error shown in screenshot

### Target Solution
- ✅ Organized folder structure
- ✅ Clear import paths
- ✅ Professional organization
- ✅ All imports working

---

## 🚀 3 QUICK ACTIONS

```bash
# 1. Create folders
RESTRUCTURE_STEP1.bat     # Windows
# OR
bash restructure.sh       # macOS/Linux

# 2. Move files & update imports
# Follow RESTRUCTURING_COMPLETE_GUIDE.md

# 3. Test it works
npm run dev
npx tsc --noEmit
npm run build
```

---

## 📁 FILE MOVEMENT CHECKLIST

### ✅ Move These FILES (13 total)

FROM ROOT → TO NEW LOCATION:

```
colors.ts                    → src/constants/colors.ts
Property.ts                  → src/types/Property.ts
useProperties.ts             → src/hooks/useProperties.ts
Navbar.tsx                   → src/components/Navbar.tsx
Footer.tsx                   → src/components/Footer.tsx
HeroSection.tsx              → src/components/Sections/HeroSection.tsx
FeaturedProperties.tsx       → src/components/Sections/FeaturedProperties.tsx
PropertyCard.tsx             → src/components/Sections/PropertyCard.tsx
Testimonials.tsx             → src/components/Sections/Testimonials.tsx
CTASection.tsx               → src/components/Sections/CTASection.tsx
index.css                    → src/styles/index.css
App.tsx                      → src/App.tsx
main.tsx                     → src/main.tsx
```

### ✅ CREATE NEW FILES (4 barrel exports)

```
src/components/index.ts
src/components/Sections/index.ts
src/constants/index.ts
src/types/index.ts
```

### ✅ KEEP IN ROOT

```
package.json
vite.config.ts
tailwind.config.ts
tsconfig.json
index.html (but update script src)
.env, .gitignore, etc
```

---

## 🔧 IMPORT UPDATES REQUIRED

### In `src/hooks/useProperties.ts`
```diff
- import { Property, Testimonial } from './Property';
+ import type { Property, Testimonial } from '../types';
```

### In `src/components/Navbar.tsx`
```diff
- import { COLORS } from '../colors';
+ import { COLORS } from '../constants';
```

### In `src/components/Sections/PropertyCard.tsx`
```diff
- import { Property } from '../Property';
+ import type { Property } from '../../types';
- import { COLORS } from '../colors';
+ import { COLORS } from '../../constants';
```

### In `src/components/Sections/HeroSection.tsx`
```diff
- import { COLORS } from '../colors';
+ import { COLORS } from '../../constants';
```

### In `src/components/Sections/FeaturedProperties.tsx`
```diff
- import { useProperties } from '../useProperties';
+ import { useProperties } from '../../hooks/useProperties';
- import { PropertyCard } from '../PropertyCard';
+ import { PropertyCard } from './PropertyCard';
- import { COLORS } from '../colors';
+ import { COLORS } from '../../constants';
```

### In `src/components/Sections/Testimonials.tsx`
```diff
- import { useTestimonials } from '../useProperties';
+ import { useTestimonials } from '../../hooks/useProperties';
- import { COLORS } from '../colors';
+ import { COLORS } from '../../constants';
```

### In `src/components/Sections/CTASection.tsx`
```diff
- import { COLORS } from '../colors';
+ import { COLORS } from '../../constants';
```

### In `src/App.tsx`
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

### In `index.html`
```diff
- <script type="module" src="/main.tsx"></script>
+ <script type="module" src="/src/main.tsx"></script>
```

---

## 📦 BARREL EXPORT FILES

### `src/components/index.ts`
```typescript
export { Navbar } from './Navbar';
export { Footer } from './Footer';
```

### `src/components/Sections/index.ts`
```typescript
export { HeroSection } from './HeroSection';
export { FeaturedProperties } from './FeaturedProperties';
export { PropertyCard } from './PropertyCard';
export { Testimonials } from './Testimonials';
export { CTASection } from './CTASection';
```

### `src/constants/index.ts`
```typescript
export { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, FONT_WEIGHTS, SHADOWS, ANIMATION, EASE } from './colors';
```

### `src/types/index.ts`
```typescript
export type { Property, Testimonial, NavLink, ContactInfo } from './Property';
```

---

## ⚠️ COMMON MISTAKES

| ❌ Wrong | ✅ Right |
|---------|---------|
| `import { COLORS } from '../colors'` | `import { COLORS } from '../../constants'` |
| `import { Navbar } from './Navbar'` (in App.tsx) | `import { Navbar } from './components'` |
| `import { Property } from './Property'` | `import type { Property } from '../../types'` |
| No barrel exports | Create index.ts files |
| Forget to update imports | Update all imports BEFORE testing |

---

## 🧪 VERIFICATION COMMANDS

```bash
# Start dev server
npm run dev
# Expected: No errors, page loads at localhost:3000

# Type check
npx tsc --noEmit
# Expected: 0 errors

# Build
npm run build
# Expected: Build completes successfully

# Check console
# Expected: No import errors
```

---

## 📊 TIME ESTIMATE

| Task | Time |
|------|------|
| Create folders | 1 min |
| Move files | 5 min |
| Update imports | 10 min |
| Create barrel exports | 2 min |
| Test & verify | 5 min |
| **Total** | **~20 min** |

---

## 🎯 STEP-BY-STEP EXECUTION (QUICK VERSION)

### 1️⃣ Setup (1 min)
```bash
RESTRUCTURE_STEP1.bat
```

### 2️⃣ Move Constants Files (1 min)
- `colors.ts` → `src/constants/colors.ts`
- Create `src/constants/index.ts` with export

### 3️⃣ Move Type Files (1 min)
- `Property.ts` → `src/types/Property.ts`
- Create `src/types/index.ts` with export

### 4️⃣ Move Hook Files (1 min)
- `useProperties.ts` → `src/hooks/useProperties.ts`
- Update imports: `../types` instead of `./Property`

### 5️⃣ Move Base Components (2 min)
- `Navbar.tsx` → `src/components/Navbar.tsx` (update: `../constants`)
- `Footer.tsx` → `src/components/Footer.tsx` (update: `../constants`)
- Create `src/components/index.ts` with exports

### 6️⃣ Move Section Components (5 min)
- `HeroSection.tsx` → `src/components/Sections/` (update: `../../constants`)
- `FeaturedProperties.tsx` → `src/components/Sections/` (update all imports)
- `PropertyCard.tsx` → `src/components/Sections/` (update all imports)
- `Testimonials.tsx` → `src/components/Sections/` (update all imports)
- `CTASection.tsx` → `src/components/Sections/` (update: `../../constants`)
- Create `src/components/Sections/index.ts` with exports

### 7️⃣ Move Other Files (2 min)
- `index.css` → `src/styles/index.css`
- `App.tsx` → `src/App.tsx` (update imports)
- `main.tsx` → `src/main.tsx`

### 8️⃣ Update Configuration (1 min)
- `index.html`: update script src to `/src/main.tsx`

### 9️⃣ Test (5 min)
```bash
npm run dev
npx tsc --noEmit
npm run build
```

---

## 💾 FILES FOR REFERENCE

| Document | Contains |
|----------|----------|
| RESTRUCTURING_COMPLETE_GUIDE.md | Detailed step-by-step guide |
| COMPLETE_RESTRUCTURED_FILES.md | All file contents (ready to copy) |
| RESTRUCTURE_STEP1.bat | Folder creation script |
| restructure.sh | Folder creation script |

---

## ✅ SUCCESS CRITERIA

After restructuring:

- ✅ Landing page loads at localhost:3000
- ✅ No errors in browser console
- ✅ TypeScript compiler: 0 errors
- ✅ Build completes: `npm run build`
- ✅ All components visible and functional
- ✅ Responsive design works

---

## 🎉 YOU'RE SET!

You have:
- ✅ Clear folder structure
- ✅ Step-by-step instructions
- ✅ All file contents ready
- ✅ Import examples
- ✅ Verification steps

**Ready? Start with Step 1:** `RESTRUCTURE_STEP1.bat`

---

**Tip:** Bookmark this page for quick reference while working! 📌
