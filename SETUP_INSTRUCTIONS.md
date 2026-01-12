# Washera Android App - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:

- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **Java JDK** (v11 or higher) - [Download](https://adoptium.net/)
- ✅ **Android Studio** - [Download](https://developer.android.com/studio)
- ✅ **Android SDK** (API 21+)
- ✅ **React Native CLI** - Install with: `npm install -g react-native-cli`

## Step 1: Install Dependencies

```bash
cd WASHERA_ANDROID_APP
npm install
```

## Step 2: Android Setup

### 2.1 Install Android Dependencies

1. Open Android Studio
2. Go to **Tools > SDK Manager**
3. Install:
   - Android SDK Platform 33
   - Android SDK Build-Tools
   - Android SDK Platform-Tools
   - Android Emulator

### 2.2 Configure Environment Variables

Add to your `~/.bashrc` or `~/.zshrc` (Mac/Linux) or Environment Variables (Windows):

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

### 2.3 Create Android Project Structure

If the `android/` folder doesn't exist, you'll need to initialize it:

```bash
npx react-native init WasheraMobileApp --template react-native-template-typescript
```

Then copy the `src/` folder from this project.

## Step 3: Run the App

### Option 1: Using React Native CLI

```bash
# Start Metro bundler
npm start

# In another terminal, run Android
npm run android
```

### Option 2: Using Android Studio

1. Open Android Studio
2. Open the `android/` folder
3. Wait for Gradle sync to complete
4. Click the **Run** button (or press Shift+F10)

## Step 4: Test the App

### Test QR Codes

Since this is a development app, you can use any QR code generator to create test codes:

- **Bag QR Code Format**: `BAG-ORD-001`
- **Locker QR Code Format**: `LOCKER-001`

### Test Login

Use any email and password to login (demo mode):
- Email: `staff@washera.com`
- Password: `password123`

## Troubleshooting

### Issue: "SDK location not found"
**Solution**: Set `ANDROID_HOME` environment variable

### Issue: "Gradle build failed"
**Solution**: 
```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
```

### Issue: "Camera permission denied"
**Solution**: The app will request permission on first use. Make sure to grant it.

### Issue: "Metro bundler not starting"
**Solution**:
```bash
npm start -- --reset-cache
```

### Issue: "Port 8081 already in use"
**Solution**:
```bash
# Kill the process
lsof -ti:8081 | xargs kill -9

# Or use a different port
npm start -- --port 8082
```

## Project Structure

```
WASHERA_ANDROID_APP/
├── src/
│   ├── screens/          # All app screens
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation setup
│   ├── store/            # State management (Zustand)
│   ├── services/         # API services
│   ├── types/            # TypeScript types
│   └── utils/            # Utilities and constants
├── android/              # Android native code
├── package.json
└── index.js              # App entry point
```

## Features Implemented

✅ **Authentication**
- Login screen
- Session management
- Auto-logout

✅ **Dashboard**
- Statistics cards
- Quick actions
- Recent orders

✅ **QR Scanner**
- Bag QR code scanning
- Locker QR code scanning
- Camera permissions

✅ **Order Processing**
- Order list
- Order details
- Status workflow
- Add items (bulk orders)

✅ **Locker Management**
- Locker list
- Locker details
- Compartment grid
- Order assignment

✅ **Settings**
- Profile display
- Logout functionality

## Next Steps

1. **Connect to Backend API**
   - Update API endpoints in `src/services/api/`
   - Replace mock data with real API calls

2. **Add Features**
   - Push notifications
   - Offline mode
   - Invoice management

3. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests

4. **Deployment**
   - Build release APK
   - Sign the app
   - Upload to Google Play Store

## Support

For issues or questions:
- Check the main documentation: `MOBILE_APP_ANALYSIS.md`
- Review the code comments
- Check React Native documentation: https://reactnative.dev/

---

**Happy Coding! 🚀**

