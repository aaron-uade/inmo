@echo off
REM Create directory structure
for /d %%i in (components pages styles constants types hooks utils) do (
  if not exist "src\%%i" mkdir "src\%%i"
)

REM Copy color constants
copy colors.ts src\constants\colors.ts >nul 2>&1
if not exist "src\constants\colors.ts" (
  echo // Colors placeholder > src\constants\colors.ts
)

REM Now run Node setup-files.js with the directories created
node setup-files.js
