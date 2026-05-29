#!/bin/bash
# Project Restructuring Script for macOS/Linux

echo ""
echo "============================================================"
echo "Real Estate Landing Page - Project Restructuring"
echo "============================================================"
echo ""

# Create folder structure
echo "[*] Creating folder structure..."
mkdir -p src/components/Sections
mkdir -p src/constants
mkdir -p src/types
mkdir -p src/hooks
mkdir -p src/styles
mkdir -p public

echo "[✓] Folders created successfully!"
echo ""
echo "============================================================"
echo "Next Steps:"
echo "============================================================"
echo ""
echo "1. Move files to proper locations (see RESTRUCTURING_GUIDE.md)"
echo "2. Update imports in all files"
echo "3. Create index.ts barrel exports"
echo "4. Run: npm run dev"
echo ""
echo "See RESTRUCTURING_GUIDE.md for complete instructions"
echo "============================================================"
echo ""
