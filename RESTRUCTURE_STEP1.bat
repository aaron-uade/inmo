@echo off
REM ============================================================
REM Real Estate Landing Page - Project Restructuring Script
REM ============================================================
REM This script reorganizes the project into a standard JS structure
REM Execute this BEFORE moving/updating files

echo.
echo ============================================================
echo Real Estate Landing Page - Project Restructuring
echo ============================================================
echo.

REM Create folder structure
echo [*] Creating folder structure...
mkdir src 2>nul
mkdir src\components 2>nul
mkdir src\components\Sections 2>nul
mkdir src\constants 2>nul
mkdir src\types 2>nul
mkdir src\hooks 2>nul
mkdir src\styles 2>nul
mkdir public 2>nul

echo [✓] Folders created successfully!
echo.

REM Display structure
echo ============================================================
echo Final Project Structure:
echo ============================================================
echo.
echo inmo/
echo ├── src/
echo │   ├── components/
echo │   │   ├── Navbar.tsx
echo │   │   ├── Footer.tsx
echo │   │   ├── index.ts
echo │   │   └── Sections/
echo │   │       ├── HeroSection.tsx
echo │   │       ├── FeaturedProperties.tsx
echo │   │       ├── PropertyCard.tsx
echo │   │       ├── Testimonials.tsx
echo │   │       ├── CTASection.tsx
echo │   │       └── index.ts
echo │   ├── constants/
echo │   │   ├── colors.ts
echo │   │   └── index.ts
echo │   ├── types/
echo │   │   ├── Property.ts
echo │   │   └── index.ts
echo │   ├── hooks/
echo │   │   └── useProperties.ts
echo │   ├── styles/
echo │   │   └── index.css
echo │   ├── App.tsx
echo │   └── main.tsx
echo ├── public/
echo ├── index.html
echo └── ...config files...
echo.
echo ============================================================
echo Next Steps:
echo ============================================================
echo.
echo 1. Files to MOVE (cut from root and paste into src/):
echo    □ colors.ts → src/constants/colors.ts
echo    □ Property.ts → src/types/Property.ts
echo    □ useProperties.ts → src/hooks/useProperties.ts
echo    □ Navbar.tsx → src/components/Navbar.tsx
echo    □ Footer.tsx → src/components/Footer.tsx
echo    □ HeroSection.tsx → src/components/Sections/HeroSection.tsx
echo    □ FeaturedProperties.tsx → src/components/Sections/FeaturedProperties.tsx
echo    □ PropertyCard.tsx → src/components/Sections/PropertyCard.tsx
echo    □ Testimonials.tsx → src/components/Sections/Testimonials.tsx
echo    □ CTASection.tsx → src/components/Sections/CTASection.tsx
echo    □ index.css → src/styles/index.css
echo    □ App.tsx → src/App.tsx
echo    □ main.tsx → src/main.tsx
echo.
echo 2. Files to KEEP in root:
echo    □ package.json
echo    □ vite.config.ts
echo    □ tailwind.config.ts
echo    □ tsconfig.json
echo    □ index.html
echo    □ ...other config files...
echo.
echo 3. After moving files, update imports in files according to
echo    RESTRUCTURING_GUIDE.md
echo.
echo 4. Create index.ts files in each folder for barrel exports
echo.
echo ============================================================
echo Run "npm run dev" after completing the restructuring!
echo ============================================================
echo.
pause
