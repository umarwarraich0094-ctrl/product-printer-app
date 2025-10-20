#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Product Printer Mobile App...\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 14) {
  console.error('❌ Node.js version 14 or higher is required. Current version:', nodeVersion);
  process.exit(1);
}

console.log('✅ Node.js version check passed:', nodeVersion);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Check if we're on macOS for iOS setup
if (process.platform === 'darwin') {
  console.log('\n🍎 Setting up iOS dependencies...');
  try {
    execSync('cd ios && pod install && cd ..', { stdio: 'inherit' });
    console.log('✅ iOS dependencies installed successfully');
  } catch (error) {
    console.warn('⚠️  iOS setup failed. Make sure you have CocoaPods installed.');
  }
}

// Create debug keystore for Android
const keystorePath = path.join('android', 'app', 'debug.keystore');
if (!fs.existsSync(keystorePath)) {
  console.log('\n🔑 Creating debug keystore for Android...');
  try {
    execSync(
      `keytool -genkey -v -keystore ${keystorePath} -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android -dname "CN=Android Debug,O=Android,C=US"`,
      { stdio: 'inherit' }
    );
    console.log('✅ Debug keystore created');
  } catch (error) {
    console.warn('⚠️  Could not create debug keystore. Make sure Java is installed.');
  }
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📱 To run the app:');
console.log('   Android: npm run android');
console.log('   iOS:     npm run ios');
console.log('\n📖 Check README.md for more information.');

console.log('\n🔧 Next steps:');
console.log('1. Make sure you have Android Studio installed for Android development');
console.log('2. Make sure you have Xcode installed for iOS development (macOS only)');
console.log('3. Connect a device or start an emulator');
console.log('4. Run the app using the commands above');
