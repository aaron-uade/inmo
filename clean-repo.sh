#!/usr/bin/env bash
set -euo pipefail

echo "This script will delete duplicate source files and temporary setup scripts."
read -p "Type YES to proceed: " CONFIRM
if [[ "$CONFIRM" != "YES" ]]; then
  echo "Aborting."
  exit 1
fi

ROOT_DIR="$(pwd)"

FILES=(App.tsx main.tsx index.css Navbar.tsx HeroSection.tsx FeaturedProperties.tsx PropertyCard.tsx Testimonials.tsx CTASection.tsx Footer.tsx colors.ts Property.ts useProperties.ts)
for f in "${FILES[@]}"; do
  if [[ -f "$ROOT_DIR/$f" ]]; then
    echo "Removing $f"
    git rm --ignore-unmatch "$ROOT_DIR/$f" || true
    rm -f "$ROOT_DIR/$f"
  else
    echo "Not found: $f"
  fi
done

SCRIPTS=(restructure.js setup-files.js create_dirs.js create_dirs.bat create-structure.bat run-setup.bat setup.py setup.sh full-setup.bat restructure.bat createDirs.js setup-dirs.js)
for s in "${SCRIPTS[@]}"; do
  if [[ -f "$ROOT_DIR/$s" ]]; then
    echo "Removing $s"
    git rm --ignore-unmatch "$ROOT_DIR/$s" || true
    rm -f "$ROOT_DIR/$s"
  else
    echo "Not found: $s"
  fi
done

echo "Cleanup complete. Run 'git status' and commit the removals if correct." 
