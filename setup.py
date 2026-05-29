#!/usr/bin/env python3

import os
import shutil
from pathlib import Path

project_root = Path("C:/Users/usuario/Desktop/proyectos/inmo")

# Create directories
dirs_to_create = [
    "src/components",
    "src/pages", 
    "src/styles",
    "src/constants",
    "src/types",
    "src/hooks",
    "src/utils"
]

for dir_path in dirs_to_create:
    full_path = project_root / dir_path
    full_path.mkdir(parents=True, exist_ok=True)
    print(f"✓ Created: {dir_path}")

print("\n✓ All directories created successfully!")
