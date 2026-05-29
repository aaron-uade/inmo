@echo off
REM Clean-up script: delete duplicate source files and temporary setup scripts
REM Runs Git removals (if repo) and deletes files from filesystem.

SETLOCAL ENABLEDELAYEDEXPANSION

echo This script will delete duplicate source files and temporary setup files.
echo Make sure you have a backup or commit any changes before running.

echo.
set /p CONFIRM=Type YES to proceed: 
if /I NOT "%CONFIRM%"=="YES" (
  echo Aborting.
  exit /b 1
)

echo Removing root-level source duplicates...
set FILES=App.tsx main.tsx index.css Navbar.tsx HeroSection.tsx FeaturedProperties.tsx PropertyCard.tsx Testimonials.tsx CTASection.tsx Footer.tsx colors.ts Property.ts useProperties.ts
for %%F in (%FILES%) do (
  if exist "%%~dp0%%F" (
    echo Deleting %%F
    git rm --ignore-unmatch "%%~dp0%%F"
    del /f /q "%%~dp0%%F"
  ) else (
    echo Not found: %%F
  )
)

echo Removing temporary setup/restructure scripts...
set SCRIPTS=restructure.js setup-files.js create_dirs.js create_dirs.bat create-structure.bat run-setup.bat setup.py setup.sh full-setup.bat restructure.bat createDirs.js setup-dirs.js
for %%F in (%SCRIPTS%) do (
  if exist "%%~dp0%%F" (
    echo Deleting %%F
    git rm --ignore-unmatch "%%~dp0%%F"
    del /f /q "%%~dp0%%F"
  ) else (
    echo Not found: %%F
  )
)

echo Optional: remove generated docs that you don't want to keep (RESTRUCTURING_* , COMPLETE_RESTRUCTURED_FILES.md)

echo Cleaning complete. Run "git status" to review changes, then commit.
ENDLOCAL
pause
