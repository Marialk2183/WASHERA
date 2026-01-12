# Washera Android Mobile App

A comprehensive React Native mobile application for managing laundry operations, order processing, and locker assignments.

## Features

- ✅ **Authentication** - Secure staff login with session management
- ✅ **Dashboard** - Real-time statistics and quick actions
- ✅ **QR Scanner** - Scan bag and locker QR codes
- ✅ **Order Processing** - Complete order workflow management
- ✅ **Locker Management** - Assign orders to locker compartments
- ✅ **Settings** - Profile and app preferences

## Tech Stack

- **React Native** 0.72.6
- **TypeScript**
- **Zustand** - State management
- **React Navigation** - Navigation
- **React Native Paper** - UI components
- **Axios** - HTTP client

## Getting Started

### Prerequisites

- Node.js 18+
- Java JDK 11+
- Android Studio
- Android SDK (API 21+)

### Installation

```bash
# Install dependencies
npm install

# Run on Android
npm run android
```

### Development

```bash
# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android
```

## Project Structure

```
src/
├── screens/          # App screens
│   ├── Auth/
│   ├── Dashboard/
│   ├── Orders/
│   ├── Lockers/
│   ├── Scanner/
│   └── Settings/
├── navigation/       # Navigation setup
├── store/            # State management
├── services/         # API services
├── types/            # TypeScript types
└── utils/            # Utilities
```

## Documentation

- [Mobile App Analysis](./MOBILE_APP_ANALYSIS.md) - Complete architecture and requirements
- [Quick Start Guide](./QUICK_START_GUIDE.md) - Setup and implementation guide
- [Development Roadmap](./DEVELOPMENT_ROADMAP.md) - Development timeline
- [Setup Instructions](./SETUP_INSTRUCTIONS.md) - Detailed setup steps

## API Integration

The app currently uses mock data. To connect to your backend:

1. Update API endpoints in `src/services/api/config.ts`
2. Replace mock data in service files with real API calls
3. Configure authentication tokens

## Testing

### Test QR Codes
- Bag QR: `BAG-ORD-001`
- Locker QR: `LOCKER-001`

### Test Login
- Use any email and password (demo mode)

## License

Proprietary - All rights reserved

## Support

For questions or issues, refer to the documentation files or contact the development team.
