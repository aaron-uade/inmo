@echo off
setlocal enabledelayedexpansion
cd /d C:\Users\usuario\Desktop\proyectos\inmo

REM Create directories
if not exist src\components mkdir src\components
if not exist src\pages mkdir src\pages
if not exist src\styles mkdir src\styles
if not exist src\constants mkdir src\constants
if not exist src\types mkdir src\types
if not exist src\hooks mkdir src\hooks
if not exist src\utils mkdir src\utils

REM Check if directories exist
if exist src\components echo ✓ Directories created
if not exist src\components echo ✗ Failed to create directories
