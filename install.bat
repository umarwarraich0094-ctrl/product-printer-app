@echo off
title Product Printer App - Installation
color 0A

echo.
echo ================================================
echo    Product Printer Mobile App - Installation
echo ================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo Minimum version required: 14.x
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found
node --version

echo.
echo 📦 Installing npm dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    echo Please check your internet connection and try again
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

echo.
echo 🔧 Setting up project structure...
if not exist "android\app\src\main\res\mipmap-hdpi" mkdir "android\app\src\main\res\mipmap-hdpi"
if not exist "android\app\src\main\res\mipmap-mdpi" mkdir "android\app\src\main\res\mipmap-mdpi"
if not exist "android\app\src\main\res\mipmap-xhdpi" mkdir "android\app\src\main\res\mipmap-xhdpi"
if not exist "android\app\src\main\res\mipmap-xxhdpi" mkdir "android\app\src\main\res\mipmap-xxhdpi"
if not exist "android\app\src\main\res\mipmap-xxxhdpi" mkdir "android\app\src\main\res\mipmap-xxxhdpi"

echo ✅ Project structure created

echo.
echo ================================================
echo              Installation Complete!
echo ================================================
echo.
echo 📱 Your Product Printer app is ready!
echo.
echo 🚀 To run the app:
echo    Android: npm run android
echo    iOS:     npm run ios (macOS only)
echo.
echo 📖 Features included:
echo    ✅ Add, edit, and delete products
echo    ✅ Search and filter products
echo    ✅ Print product lists
echo    ✅ Local SQLite database
echo    ✅ Modern mobile UI
echo.
echo 🔧 Prerequisites for running:
echo    • Android Studio (for Android)
echo    • Xcode (for iOS, macOS only)
echo    • Android emulator or physical device
echo.
echo 📚 For detailed instructions, see README.md
echo.
echo Press any key to exit...
pause >nul
