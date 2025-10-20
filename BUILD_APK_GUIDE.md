# 📱 Building Android APK - Complete Guide

## 🎯 **Quick Start Options**

### **Option 1: Automatic Build (Recommended)**
```bash
# Run the build script
build-apk.bat
```

### **Option 2: Simple Build**
```bash
# Try simple build first
build-simple.bat
```

### **Option 3: Manual Build**
```bash
# Clean and build manually
cd android
./gradlew clean
./gradlew assembleRelease
```

---

## 🔧 **Prerequisites Setup**

### **1. Install Java JDK**
- Download JDK 11 or higher from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
- Install and set `JAVA_HOME` environment variable
- Example: `JAVA_HOME=C:\Program Files\Java\jdk-11`

### **2. Install Android Studio**
- Download from [https://developer.android.com/studio](https://developer.android.com/studio)
- Install Android Studio
- Open Android Studio and install Android SDK
- Set `ANDROID_HOME` environment variable
- Example: `ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk`

### **3. Set Environment Variables**
Add to your system PATH:
```
%JAVA_HOME%\bin
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

---

## 🏗️ **Build Process**

### **Step 1: Prepare Environment**
```bash
# Install dependencies
npm install --legacy-peer-deps

# Check React Native setup
npx react-native doctor
```

### **Step 2: Build APK**
```bash
# Option A: Use build script
build-apk.bat

# Option B: Manual build
cd android
./gradlew clean
./gradlew assembleRelease
cd ..
```

### **Step 3: Find Your APK**
The APK will be located at:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 📱 **APK Details**

### **App Information**
- **Package Name**: `com.productprinterapp`
- **App Name**: Product Printer
- **Version**: 1.0.0
- **Target SDK**: 33
- **Min SDK**: 21

### **Features Included**
- ✅ Product management (add, edit, delete)
- ✅ Search and filter products
- ✅ Print functionality
- ✅ SQLite database
- ✅ Modern Material Design UI

---

## 🚀 **Testing Your APK**

### **1. Install on Device**
```bash
# Enable USB debugging on your Android device
# Connect device via USB
adb install android/app/build/outputs/apk/release/app-release.apk
```

### **2. Test Features**
- Add new products
- Search and filter
- Select products for printing
- Test print preview
- Edit and delete products

---

## 📦 **Publishing to Google Play Store**

### **1. Create Release Keystore**
```bash
keytool -genkey -v -keystore product-printer-release-key.keystore -alias product-printer-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

### **2. Update gradle.properties**
```properties
MYAPP_UPLOAD_STORE_FILE=product-printer-release-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=product-printer-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=your_store_password
MYAPP_UPLOAD_KEY_PASSWORD=your_key_password
```

### **3. Build Signed APK**
```bash
cd android
./gradlew assembleRelease
```

### **4. Upload to Play Store**
- Go to [Google Play Console](https://play.google.com/console)
- Create new app
- Upload APK
- Fill in store listing details

---

## 🔧 **Troubleshooting**

### **Common Issues**

#### **1. "adb not found"**
- Add Android SDK platform-tools to PATH
- Set ANDROID_HOME environment variable

#### **2. "Java not found"**
- Install JDK 11+
- Set JAVA_HOME environment variable

#### **3. "Android SDK not found"**
- Install Android Studio
- Install Android SDK
- Set ANDROID_HOME environment variable

#### **4. Build fails with Gradle errors**
- Clean project: `cd android && ./gradlew clean && cd ..`
- Check Android SDK version compatibility
- Update Gradle if needed

### **Quick Fixes**
```bash
# Clean everything
cd android
./gradlew clean
cd ..

# Reinstall dependencies
rm -rf node_modules
npm install --legacy-peer-deps

# Try build again
cd android
./gradlew assembleRelease
```

---

## 📋 **Build Checklist**

- [ ] Java JDK 11+ installed
- [ ] Android Studio installed
- [ ] Android SDK configured
- [ ] Environment variables set
- [ ] Dependencies installed
- [ ] Project builds successfully
- [ ] APK generated
- [ ] APK tested on device
- [ ] Ready for distribution

---

## 🎉 **Success!**

Once you have your APK:
- ✅ **Test thoroughly** on different devices
- ✅ **Verify all features** work correctly
- ✅ **Prepare store listing** (screenshots, description, etc.)
- ✅ **Upload to Play Store** or distribute directly

Your Product Printer app is now ready for Android users! 🚀
