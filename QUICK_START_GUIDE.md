# Washera Android App - Quick Start Guide

## Prerequisites

Before starting development, ensure you have:

- ✅ Node.js 18+ installed
- ✅ Android Studio installed
- ✅ Java JDK 11+ installed
- ✅ Android SDK (API 21+)
- ✅ Backend API endpoints ready (or mock API)

---

## Step 1: Choose Your Technology Stack

### Recommended: React Native

**Why React Native?**
- Code reuse from your Next.js app
- Faster development
- Cross-platform (Android + iOS)
- Large community and ecosystem

**Alternative Options:**
- Flutter (if you prefer Dart)
- Native Android (Kotlin) - if Android-only is acceptable

---

## Step 2: Project Setup (React Native)

### 2.1 Initialize Project

```bash
# Using React Native CLI
npx react-native@latest init WasheraMobileApp --template react-native-template-typescript

# Or using Expo (easier for beginners)
npx create-expo-app WasheraMobileApp --template
```

### 2.2 Install Dependencies

```bash
cd WasheraMobileApp
npm install

# Core dependencies
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install axios zustand
npm install @react-native-async-storage/async-storage
npm install react-native-qrcode-scanner
npm install react-native-vector-icons
npm install react-native-paper  # or native-base for UI components
```

### 2.3 Android Setup

```bash
# Install Android dependencies
cd android
./gradlew clean
cd ..
```

---

## Step 3: Project Structure

Create the following folder structure:

```
src/
├── screens/
│   ├── Auth/
│   │   └── LoginScreen.tsx
│   ├── Dashboard/
│   │   └── DashboardScreen.tsx
│   ├── Orders/
│   │   ├── OrderListScreen.tsx
│   │   └── ProcessOrderScreen.tsx
│   ├── Lockers/
│   │   └── LockerManagementScreen.tsx
│   └── Scanner/
│       └── QRScannerScreen.tsx
├── components/
│   ├── QRScanner/
│   ├── OrderCard/
│   └── common/
├── navigation/
│   └── AppNavigator.tsx
├── store/
│   ├── authStore.ts
│   ├── orderStore.ts
│   └── lockerStore.ts
├── services/
│   ├── api/
│   └── storage/
└── utils/
    └── constants.ts
```

---

## Step 4: Basic Implementation

### 4.1 Authentication Store (zustand)

```typescript
// src/store/authStore.ts
import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface AuthState {
  user: any | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email: string, password: string) => {
    try {
      // API call here
      const response = await fetch('YOUR_API_URL/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await response.json()
      
      if (data.token) {
        await AsyncStorage.setItem('authToken', data.token)
        set({ user: data.user, isAuthenticated: true })
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  },
  logout: async () => {
    await AsyncStorage.removeItem('authToken')
    set({ user: null, isAuthenticated: false })
  },
}))
```

### 4.2 API Service

```typescript
// src/services/api/config.ts
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

const API_BASE_URL = 'YOUR_API_BASE_URL' // e.g., 'https://api.washera.com/v1'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
```

### 4.3 QR Scanner Screen

```typescript
// src/screens/Scanner/QRScannerScreen.tsx
import React, { useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import QRCodeScanner from 'react-native-qrcode-scanner'
import { RNCamera } from 'react-native-camera'

export default function QRScannerScreen({ navigation, route }) {
  const { onScan } = route.params || {}

  const onSuccess = (e: any) => {
    if (onScan) {
      onScan(e.data)
    }
    navigation.goBack()
  }

  return (
    <QRCodeScanner
      onRead={onSuccess}
      flashMode={RNCamera.Constants.FlashMode.auto}
      topContent={
        <Text style={styles.centerText}>
          Scan the QR code
        </Text>
      }
    />
  )
}

const styles = StyleSheet.create({
  centerText: {
    flex: 1,
    fontSize: 18,
    padding: 32,
    color: '#777',
  },
})
```

---

## Step 5: Navigation Setup

```typescript
// src/navigation/AppNavigator.tsx
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import LoginScreen from '../screens/Auth/LoginScreen'
import DashboardScreen from '../screens/Dashboard/DashboardScreen'
import OrderListScreen from '../screens/Orders/OrderListScreen'
import LockerManagementScreen from '../screens/Lockers/LockerManagementScreen'
import { useAuthStore } from '../store/authStore'

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Orders" component={OrderListScreen} />
      <Tab.Screen name="Lockers" component={LockerManagementScreen} />
    </Tab.Navigator>
  )
}

export default function AppNavigator() {
  const { isAuthenticated } = useAuthStore()

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
```

---

## Step 6: Run the App

### Development Mode

```bash
# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android

# Or using Android Studio
# Open android/ folder in Android Studio and click Run
```

### Build for Production

```bash
cd android
./gradlew assembleRelease
```

---

## Step 7: Testing Checklist

- [ ] Login functionality
- [ ] QR code scanning
- [ ] Order processing
- [ ] Locker management
- [ ] Offline mode
- [ ] Push notifications
- [ ] Navigation flows
- [ ] Error handling

---

## Common Issues & Solutions

### Issue: Camera Permission Denied
**Solution:** Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.CAMERA" />
```

### Issue: Network Request Failed
**Solution:** 
- For Android emulator, use `10.0.2.2` instead of `localhost`
- For physical device, use your computer's IP address
- Add network security config for HTTP (development only)

### Issue: Build Errors
**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
```

---

## Next Steps

1. ✅ Complete basic setup
2. ⬜ Implement authentication
3. ⬜ Build QR scanner
4. ⬜ Create order processing screens
5. ⬜ Add locker management
6. ⬜ Integrate with backend API
7. ⬜ Add offline support
8. ⬜ Implement push notifications
9. ⬜ Testing and optimization
10. ⬜ Deploy to Google Play Store

---

## Resources

- **React Native Docs**: https://reactnative.dev/
- **React Navigation**: https://reactnavigation.org/
- **Zustand**: https://github.com/pmndrs/zustand
- **QR Scanner**: https://github.com/moaazsidat/react-native-qrcode-scanner

---

**Need Help?** Refer to the main `MOBILE_APP_ANALYSIS.md` document for detailed architecture and feature specifications.

