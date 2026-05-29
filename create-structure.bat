@echo off
cd /d "C:\Users\usuario\Desktop\proyectos\inmo"

REM Create directories
if not exist "src" mkdir src
if not exist "src\components" mkdir src\components
if not exist "src\pages" mkdir src\pages
if not exist "src\styles" mkdir src\styles
if not exist "src\constants" mkdir src\constants
if not exist "src\types" mkdir src\types
if not exist "src\hooks" mkdir src\hooks
if not exist "src\utils" mkdir src\utils

echo ✓ All directories created successfully!
pause
