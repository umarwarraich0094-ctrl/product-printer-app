@echo off
title Product Printer App - Build APK
color 0A

echo.
echo ================================================
echo    Product Printer App - Building Release APK
echo ================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found
node --version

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
echo 🔧 Setting up Android build environment...

REM Check if Android SDK is available
if not defined ANDROID_HOME (
    echo ⚠️  ANDROID_HOME not set. Please set it to your Android SDK path
    echo Example: set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk
    echo.
    set /p ANDROID_HOME="Enter Android SDK path (or press Enter to skip): "
    if not "%ANDROID_HOME%"=="" (
        setx ANDROID_HOME "%ANDROID_HOME%"
        echo ✅ ANDROID_HOME set to: %ANDROID_HOME%
    )
)

REM Check if JAVA_HOME is available
if not defined JAVA_HOME (
    echo ⚠️  JAVA_HOME not set. Please set it to your JDK path
    echo Example: set JAVA_HOME=C:\Program Files\Java\jdk-11
    echo.
    set /p JAVA_HOME="Enter JDK path (or press Enter to skip): "
    if not "%JAVA_HOME%"=="" (
        setx JAVA_HOME "%JAVA_HOME%"
        echo ✅ JAVA_HOME set to: %JAVA_HOME%
    )
)

echo.
echo 🏗️  Building release APK...

REM Clean previous builds
call cd android && gradlew clean && cd ..

REM Build the APK
call cd android && gradlew assembleRelease && cd ..

if %errorlevel% neq 0 (
    echo ❌ Failed to build APK
    echo.
    echo 🔧 Troubleshooting:
    echo 1. Make sure Android Studio is installed
    echo 2. Set ANDROID_HOME environment variable
    echo 3. Set JAVA_HOME environment variable
    echo 4. Run: cd android && gradlew clean && cd ..
    echo 5. Try building again
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ APK built successfully!
echo.
echo 📱 Your APK is located at:
echo    android\app\build\outputs\apk\release\app-release.apk
echo.
echo 🚀 Next steps:
echo 1. Install the APK on your Android device
echo 2. Test all features
echo 3. Upload to Google Play Store (if desired)
echo.
echo Press any key to open the APK location...
pause >nul

REM Open the APK folder
if exist "android\app\build\outputs\apk\release\app-release.apk" (
    explorer "android\app\build\outputs\apk\release"
    echo ✅ APK folder opened
) else (
    echo ❌ APK not found. Build may have failed.
)

echo.
echo Press any key to exit...
pause >nul
