import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '@rneui/themed';
import { rneTheme } from './src/constants/rneTheme';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <ThemeProvider theme={rneTheme}>
      <RootNavigator />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
