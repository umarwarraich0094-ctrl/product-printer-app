@echo off
echo 🚀 Setting up Product Printer Mobile App...
echo.

echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    exit /b 1
)
echo ✅ Dependencies installed successfully

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📱 To run the app:
echo    Android: npm run android
echo    iOS:     npm run ios (macOS only)
echo.
echo 📖 Check README.md for more information.
echo.
echo 🔧 Next steps:
echo 1. Make sure you have Android Studio installed for Android development
echo 2. Make sure you have Xcode installed for iOS development (macOS only)
echo 3. Connect a device or start an emulator
echo 4. Run the app using the commands above
echo.
pause
