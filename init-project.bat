@echo off
REM Create React + TypeScript Real Estate Frontend

REM Create directory structure
if not exist "frontend" mkdir frontend
cd frontend

REM Create src directories
if not exist "src\components" mkdir src\components
if not exist "src\types" mkdir src\types
if not exist "src\hooks" mkdir src\hooks
if not exist "src\constants" mkdir src\constants
if not exist "public" mkdir public

echo Project structure created. Now run: npm install
