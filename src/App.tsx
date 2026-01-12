import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {Provider as PaperProvider} from 'react-native-paper';
import AppNavigator from './navigation/AppNavigator';
import {COLORS} from './utils/constants';

const theme = {
  colors: {
    primary: COLORS.primary,
    accent: COLORS.primary,
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.text,
    placeholder: COLORS.textSecondary,
    disabled: COLORS.textSecondary,
    backdrop: COLORS.border,
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surface} />
      <AppNavigator />
    </PaperProvider>
  );
}

