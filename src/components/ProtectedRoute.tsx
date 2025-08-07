import { useNavigation } from '@react-navigation/native';
import { Button, Text } from '@rneui/themed';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';
import { useUserStore } from '../stores/userStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallbackComponent?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  fallbackComponent,
}) => {
  const navigation = useNavigation();
  const { user, isAuthenticated, isSessionValid, session, authError } =
    useUserStore();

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
