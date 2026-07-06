@echo off
REM Build script for Windows installer (.exe)
REM Run from project root: scripts\build-windows.bat

setlocal enabledelayedexpansion

set VERSION=1.0.0
set APP_NAME=Limi
set BUILD_DIR=build\windows

echo.
echo 🪟 Building Windows installer for %APP_NAME% v%VERSION%...
echo.

if not exist "%BUILD_DIR%" mkdir "%BUILD_DIR%"

echo 📦 Building Windows installer...
cd client\electron

REM Build for Windows (both portable and installer)
call npm run build -- --win nsis --portable --publish never

REM Copy to build directory
if exist "out\Limi Setup %VERSION%.exe" (
    copy "out\Limi Setup %VERSION%.exe" "..\%BUILD_DIR%\%APP_NAME%-%VERSION%-Setup.exe"
)

if exist "out\Limi %VERSION%.exe" (
    copy "out\Limi %VERSION%.exe" "..\%BUILD_DIR%\%APP_NAME%-%VERSION%-portable.exe"
)

cd ..\..

echo.
echo ✅ Windows installer built successfully!
echo.
echo Output files:
dir "%BUILD_DIR%"
echo.
echo 📥 Installation instructions:
echo   Run: %BUILD_DIR%\%APP_NAME%-%VERSION%-Setup.exe
echo   Or portable: %BUILD_DIR%\%APP_NAME%-%VERSION%-portable.exe
echo.
