import { ThemeProvider } from '@rneui/themed';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { rneTheme } from './src/constants/rneTheme';
import RootNavigator from './src/navigation/RootNavigator';
import { useUserStore } from './src/stores/userStore';

export default function App() {
  const { validateStoredSession } = useUserStore();

  // Validate session on app startup
  useEffect(() => {
    validateStoredSession();
  }, [validateStoredSession]);

  return (
    <ThemeProvider theme={rneTheme}>
      <RootNavigator />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
