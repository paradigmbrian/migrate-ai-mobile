import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '@rneui/themed';
import { rneTheme } from './src/constants/rneTheme';
import OnboardingScreen from './src/screens/OnboardingScreen';

export default function App() {
  return (
    <ThemeProvider theme={rneTheme}>
      <OnboardingScreen />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
