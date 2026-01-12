import React, {useEffect} from 'react';
import {Text} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useAuthStore} from '../store/authStore';
import LoginScreen from '../screens/Auth/LoginScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import OrderListScreen from '../screens/Orders/OrderListScreen';
import ProcessOrderScreen from '../screens/Orders/ProcessOrderScreen';
import LockerListScreen from '../screens/Lockers/LockerListScreen';
import LockerDetailScreen from '../screens/Lockers/LockerDetailScreen';
import QRScannerScreen from '../screens/Scanner/QRScannerScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import {COLORS} from '../utils/constants';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
        },
      }}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrderListScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>📦</Text>,
        }}
      />
      <Tab.Screen
        name="Lockers"
        component={LockerListScreen}
        options={{
          tabBarLabel: 'Lockers',
          tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>🔒</Text>,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>⚙️</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const {isAuthenticated, isLoading, checkAuth} = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  if (isLoading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="ProcessOrder"
              component={ProcessOrderScreen}
              options={{headerShown: true, title: 'Process Order'}}
            />
            <Stack.Screen
              name="OrderDetail"
              component={ProcessOrderScreen}
              options={{headerShown: true, title: 'Order Details'}}
            />
            <Stack.Screen
              name="LockerDetail"
              component={LockerDetailScreen}
              options={{headerShown: true, title: 'Locker Details'}}
            />
            <Stack.Screen
              name="Scanner"
              component={QRScannerScreen}
              options={{headerShown: true, title: 'Scan QR Code'}}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

