@echo off
REM Project Restructuring Script
REM Creates proper folder structure for JavaScript project

echo Creating directory structure...

REM Create src directory structure
mkdir src\components
mkdir src\components\Sections
mkdir src\constants
mkdir src\types
mkdir src\hooks
mkdir src\styles
mkdir src\utils

REM Create public directory if not exists
if not exist public mkdir public

echo.
echo Directory structure created successfully!
echo.
echo Structure created:
echo - src/components (all React components)
echo - src/components/Sections (page sections)
echo - src/constants (color constants, config)
echo - src/types (TypeScript interfaces)
echo - src/hooks (custom React hooks)
echo - src/styles (global styles)
echo - src/utils (utility functions)
echo - public (static assets)
echo.
echo Next step: Run "npm install" to install dependencies
