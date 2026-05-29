# Complete File Organization Guide

## Project Structure (After Restructuring)

```
inmo/
├── src/
│   ├── components/
│   │   ├── index.ts
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Sections/
│   │       ├── index.ts
│   │       ├── HeroSection.tsx
│   │       ├── FeaturedProperties.tsx
│   │       ├── Testimonials.tsx
│   │       └── CTASection.tsx
│   │
│   ├── constants/
│   │   ├── index.ts
│   │   └── colors.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── hooks/
│   │   └── useProperties.ts
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── public/
│
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
├── package.json
└── ...config files...
```

## File Organization Plan

### 1. Create Folder Structure
Run this command OR the restructure.bat script:
```bash
mkdir src/components src/components/Sections src/constants src/types src/hooks src/styles public
```

### 2. Move Files (Manual Steps or using script)

#### Constants
- `colors.ts` → `src/constants/colors.ts`
- Create `src/constants/index.ts` for exports

#### Types
- `Property.ts` → `src/types/index.ts`

#### Hooks
- `useProperties.ts` → `src/hooks/useProperties.ts`

#### Components - Base Components
- `Navbar.tsx` → `src/components/Navbar.tsx`
- `Footer.tsx` → `src/components/Footer.tsx`
- Create `src/components/index.ts` for exports

#### Components - Sections
- `HeroSection.tsx` → `src/components/Sections/HeroSection.tsx`
- `FeaturedProperties.tsx` → `src/components/Sections/FeaturedProperties.tsx`
- `PropertyCard.tsx` → `src/components/Sections/PropertyCard.tsx`
- `Testimonials.tsx` → `src/components/Sections/Testimonials.tsx`
- `CTASection.tsx` → `src/components/Sections/CTASection.tsx`
- Create `src/components/Sections/index.ts` for exports

#### Styling
- `index.css` → `src/styles/index.css`

#### Root Level
- `App.tsx` → `src/App.tsx`
- `main.tsx` → `src/main.tsx`
- `index.html` → stays in root

## Import Updates Required

### In `src/main.tsx`
```typescript
import './styles/index.css';
import App from './App';
```

### In `src/App.tsx`
```typescript
import './styles/index.css';
import { Navbar } from './components';
import { HeroSection, FeaturedProperties, Testimonials, CTASection } from './components/Sections';
import { Footer } from './components';
```

### In `src/components/index.ts`
```typescript
export { Navbar } from './Navbar';
export { Footer } from './Footer';
```

### In `src/components/Sections/index.ts`
```typescript
export { HeroSection } from './HeroSection';
export { FeaturedProperties } from './FeaturedProperties';
export { Testimonials } from './Testimonials';
export { CTASection } from './CTASection';
```

### In `src/constants/index.ts`
```typescript
export { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, FONT_WEIGHTS, SHADOWS, ANIMATION, EASE } from './colors';
```

### In `src/types/index.ts`
```typescript
export type { Property, Testimonial, NavLink, ContactInfo } from './types';
```

### In Component Files
- `src/components/Sections/HeroSection.tsx`:
  ```typescript
  import { COLORS } from '../../constants';
  import { FaSearch, FaArrowRight } from 'react-icons/fa';
  ```

- `src/components/Sections/FeaturedProperties.tsx`:
  ```typescript
  import { FaArrowRight } from 'react-icons/fa';
  import { useProperties } from '../../hooks/useProperties';
  import { PropertyCard } from './PropertyCard';
  import { COLORS } from '../../constants';
  ```

- `src/components/Sections/PropertyCard.tsx`:
  ```typescript
  import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
  import type { Property } from '../../types';
  import { COLORS } from '../../constants';
  ```

- `src/components/Sections/Testimonials.tsx`:
  ```typescript
  import { FaStar, FaQuoteLeft } from 'react-icons/fa';
  import { useTestimonials } from '../../hooks/useProperties';
  import { COLORS } from '../../constants';
  ```

- `src/components/Sections/CTASection.tsx`:
  ```typescript
  import { FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
  import { COLORS } from '../../constants';
  ```

- `src/components/Navbar.tsx`:
  ```typescript
  import { useState } from 'react';
  import { FaBars, FaTimes, FaHome } from 'react-icons/fa';
  import { COLORS } from '../constants';
  ```

- `src/components/Footer.tsx`:
  ```typescript
  import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
  import { COLORS } from '../constants';
  ```

- `src/hooks/useProperties.ts`:
  ```typescript
  import type { Property, Testimonial } from '../types';
  ```

## Verification Checklist

After moving files, check:
- ✅ All imports use correct relative paths
- ✅ No files reference old root-level paths
- ✅ Barrel exports (index.ts) working correctly
- ✅ TypeScript resolves all modules
- ✅ No circular dependencies
- ✅ `npm run dev` works without errors

## Commands to Execute

```bash
# 1. Create folder structure (Windows)
restructure.bat

# 2. Move files to proper locations (you'll do this manually or with scripts)

# 3. Update all imports in files (see Import Updates above)

# 4. Verify everything works
npm run dev

# 5. Check for type errors
npx tsc --noEmit

# 6. Build for production
npm run build
```
