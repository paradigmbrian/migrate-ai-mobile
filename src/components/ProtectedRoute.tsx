import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../stores/userStore';
import { theme } from '../constants/theme';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireOnboarding?: boolean;
  fallbackComponent?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireOnboarding = false,
  fallbackComponent,
}) => {
  const navigation = useNavigation();
  const {
    user,
    isAuthenticated,
    isSessionValid,
    isOnboardingComplete,
    session,
    authError,
  } = useUserStore();

  // Show loading state while checking authentication
  if (!isAuthenticated || !user) {
    return (
      fallbackComponent || (
        <View style={styles.container}>
          <Text style={styles.title}>Authentication Required</Text>
          <Text style={styles.subtitle}>Please log in to continue</Text>
          <Button
            title="Go to Login"
            onPress={() => navigation.navigate('Login' as never)}
            containerStyle={styles.button}
          />
        </View>
      )
    );
  }

  // Show session expired message
  if (!isSessionValid || !session?.isActive) {
    return (
      fallbackComponent || (
        <View style={styles.container}>
          <Text style={styles.title}>Session Expired</Text>
          <Text style={styles.subtitle}>
            Your session has expired. Please log in again.
          </Text>
          <Button
            title="Log In Again"
            onPress={() => navigation.navigate('Login' as never)}
            containerStyle={styles.button}
          />
        </View>
      )
    );
  }

  // Show onboarding required message
  if (requireOnboarding && !isOnboardingComplete) {
    return (
      fallbackComponent || (
        <View style={styles.container}>
          <Text style={styles.title}>Complete Your Profile</Text>
          <Text style={styles.subtitle}>
            Please complete your profile to continue
          </Text>
          <Button
            title="Complete Profile"
            onPress={() => navigation.navigate('AccountCreation' as never)}
            containerStyle={styles.button}
          />
        </View>
      )
    );
  }

  // Show authentication error if any
  if (authError) {
    return (
      fallbackComponent || (
        <View style={styles.container}>
          <Text style={styles.title}>Authentication Error</Text>
          <Text style={styles.subtitle}>{authError.message}</Text>
          <Button
            title="Try Again"
            onPress={() => navigation.navigate('Login' as never)}
            containerStyle={styles.button}
          />
        </View>
      )
    );
  }

  // User is authenticated and authorized, render children
  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    width: '100%',
    maxWidth: 200,
  },
});

export default ProtectedRoute;
