# Restructuring Instructions - Manual Steps

Due to environmental limitations, please follow these manual steps to restructure your project:

## Step 1: Create the Directory Structure

Using VS Code Terminal or your file explorer, create these folders:
```
src/
├── components/
├── pages/
├── styles/
├── constants/
├── types/
├── hooks/
└── utils/
```

## Step 2: Move / Copy Files

Once directories are created, you can run this command in the project root:

```bash
# Copy color constants
cp colors.ts src/constants/colors.ts

# Copy types
cp Property.ts src/types/Property.ts

# Copy hooks
cp useProperties.ts src/hooks/useProperties.ts

# Copy styles
cp index.css src/styles/index.css

# Copy components (these will need import updates)
cp Navbar.tsx src/components/Navbar.tsx
cp HeroSection.tsx src/components/HeroSection.tsx
cp FeaturedProperties.tsx src/components/FeaturedProperties.tsx
cp PropertyCard.tsx src/components/PropertyCard.tsx
cp Testimonials.tsx src/components/Testimonials.tsx
cp CTASection.tsx src/components/CTASection.tsx
cp Footer.tsx src/components/Footer.tsx

# Copy entry files
cp App.tsx src/App.tsx
cp main.tsx src/main.tsx
```

## Step 3: Update Import Paths

After files are in place, update the import paths in each file. The path changes needed are documented in the following files that will be auto-created with correct imports once the structure is established.

## Quick Commands:
1. Open VS Code Terminal (Ctrl + `)
2. Create dirs: `mkdir -p src/{components,pages,styles,constants,types,hooks,utils}`
3. Run the copy commands above
4. Then run: `npm run build` to verify everything works

Alternatively, just manually create the folders using VS Code's file explorer and drag/drop the files, updating imports as you go.
