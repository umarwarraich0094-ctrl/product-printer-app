@echo off
title Product Printer App - Setup GitHub Build
color 0A

echo.
echo ================================================
echo    Product Printer App - Setup GitHub Build
echo ================================================
echo.

echo 🚀 This will help you set up automatic APK building with GitHub Actions
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is not installed
    echo Please install Git from https://git-scm.com/
    echo.
    pause
    exit /b 1
)

echo ✅ Git found
git --version

echo.
echo 📋 Steps to build your APK automatically:
echo.
echo 1. Create a GitHub account (if you don't have one)
echo 2. Create a new repository on GitHub
echo 3. Push this code to GitHub
echo 4. GitHub Actions will automatically build your APK
echo 5. Download the APK from the Actions tab
echo.

set /p GITHUB_REPO="Enter your GitHub repository URL (e.g., https://github.com/username/product-printer-app): "

if "%GITHUB_REPO%"=="" (
    echo ⚠️  No repository URL provided. You can set this up later.
    echo.
    echo 📝 Manual setup instructions:
    echo 1. Go to https://github.com/new
    echo 2. Create a new repository named 'product-printer-app'
    echo 3. Run these commands:
    echo    git init
    echo    git add .
    echo    git commit -m "Initial commit"
    echo    git branch -M main
    echo    git remote add origin YOUR_REPO_URL
    echo    git push -u origin main
    echo.
    echo 4. Go to Actions tab in your GitHub repository
    echo 5. The build will start automatically
    echo 6. Download APK from the build artifacts
    echo.
    pause
    exit /b 0
)

echo.
echo 🔧 Setting up Git repository...

REM Initialize git if not already done
if not exist ".git" (
    git init
    echo ✅ Git repository initialized
)

REM Add all files
git add .
echo ✅ Files added to git

REM Commit changes
git commit -m "Initial commit: Product Printer App with GitHub Actions build"
echo ✅ Changes committed

REM Set main branch
git branch -M main
echo ✅ Main branch set

REM Add remote origin
git remote remove origin 2>nul
git remote add origin %GITHUB_REPO%
echo ✅ Remote origin set to: %GITHUB_REPO%

echo.
echo 🚀 Pushing to GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    echo ❌ Failed to push to GitHub
    echo.
    echo 🔧 Troubleshooting:
    echo 1. Make sure the repository URL is correct
    echo 2. Make sure you have access to the repository
    echo 3. Try creating the repository on GitHub first
    echo.
    echo 📝 Manual push instructions:
    echo    git push -u origin main
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Code pushed to GitHub successfully!
echo.
echo 🎉 Next steps:
echo 1. Go to your GitHub repository: %GITHUB_REPO%
echo 2. Click on the 'Actions' tab
echo 3. Wait for the build to complete (usually 5-10 minutes)
echo 4. Download the APK from the build artifacts
echo 5. Install and test on your Android device
echo.
echo 📱 Your APK will be automatically built and ready for download!
echo.
pause
