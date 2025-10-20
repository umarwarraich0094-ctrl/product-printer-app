@echo off
title Product Printer App - Simple APK Build
color 0A

echo.
echo ================================================
echo    Product Printer App - Simple APK Build
echo ================================================
echo.

echo 📦 Installing dependencies...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed

echo.
echo 🏗️  Building APK with React Native CLI...

REM Try to build with React Native CLI
call npx react-native build-android --mode=release

if %errorlevel% neq 0 (
    echo.
    echo ⚠️  React Native CLI build failed. This usually means:
    echo 1. Android Studio is not installed
    echo 2. Android SDK is not configured
    echo 3. JAVA_HOME is not set
    echo.
    echo 🔧 To fix this, you need to:
    echo 1. Install Android Studio from https://developer.android.com/studio
    echo 2. Set up Android SDK
    echo 3. Set JAVA_HOME environment variable
    echo 4. Run the build-apk.bat script instead
    echo.
    echo 📱 Alternative: Use the demo.html file to test the app in browser
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ APK built successfully!
echo.
echo 📱 Your APK is ready for installation
echo.
pause
