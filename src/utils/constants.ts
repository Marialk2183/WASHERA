// API Configuration
export const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000/api' // Android emulator
  : 'https://api.washera.com/v1';

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  OFFLINE_QUEUE: 'offlineQueue',
};

// Colors
export const COLORS = {
  primary: '#0ea5e9',
  primaryDark: '#0284c7',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  background: '#f9fafb',
  surface: '#ffffff',
  text: '#111827',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'Washera',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@washera.com',
};

