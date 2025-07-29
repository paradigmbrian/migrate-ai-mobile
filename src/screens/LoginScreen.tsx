import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Button, Card, Icon } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../stores/userStore';
import { theme } from '../constants/theme';
import { MaritalStatus } from '../types';

const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, isAuthenticated, createUser } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if user already exists in local storage
    if (user && isAuthenticated) {
      // User exists, navigate to main app
      navigation.navigate('Main' as never);
    }
  }, [user, isAuthenticated, navigation]);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      // For now, if no user exists, create a default user
      // This will be replaced with Auth0 authentication later
      if (!user) {
        const defaultUser = {
          firstName: 'Demo',
          lastName: 'User',
          age: 30,
          maritalStatus: 'single' as MaritalStatus,
          profession: 'Software Engineer',
          dependents: 0,
          email: 'demo@example.com',
          originCountry: {
            code: '',
            name: '',
            flag: '',
            region: '',
          },
          destinationCountry: {
            code: '',
            name: '',
            flag: '',
            region: '',
          },
          reasonForMoving: '',
        };

        await createUser(defaultUser);
        Alert.alert('Welcome Back!', 'You have been logged in successfully.', [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('Main' as never),
          },
        ]);
      } else {
        // User exists, navigate to main app
        navigation.navigate('Main' as never);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to log in. Please try again.');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUpInstead = () => {
    navigation.navigate('AccountCreation' as never);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon
          name="login"
          size={60}
          color={theme.colors.primary}
          style={styles.headerIcon}
        />
        <Text h2 style={styles.title}>
          Welcome Back
        </Text>
        <Text style={styles.subtitle}>
          Sign in to continue your migration journey
        </Text>
      </View>

      <Card containerStyle={styles.loginCard}>
        <View style={styles.content}>
          <View style={styles.statusContainer}>
            <Icon
              name={user ? 'check-circle' : 'info'}
              size={24}
              color={user ? '#10B981' : theme.colors.primary}
              style={styles.statusIcon}
            />
            <Text style={styles.description}>
              {user
                ? 'You are already logged in. Click continue to access your account.'
                : 'No existing account found. Click login to create a demo account or sign up for a new account.'}
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title={user ? 'Continue to App' : 'Login (Demo)'}
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
              containerStyle={styles.loginButton}
              buttonStyle={styles.loginButtonStyle}
              icon={{
                name: user ? 'home' : 'login',
                color: '#FFFFFF',
                size: 16,
              }}
            />

            {!user && (
              <Button
                title="Sign Up Instead"
                type="outline"
                onPress={handleSignUpInstead}
                containerStyle={styles.signUpButton}
                buttonStyle={styles.signUpButtonStyle}
                icon={{
                  name: 'person-add',
                  color: theme.colors.primary,
                  size: 16,
                }}
              />
            )}

            <Button
              title="Back to Welcome"
              type="clear"
              onPress={() => navigation.goBack()}
              containerStyle={styles.backButton}
              titleStyle={styles.backButtonText}
              icon={{
                name: 'arrow-back',
                color: theme.colors.textSecondary,
                size: 16,
              }}
            />
          </View>
        </View>
      </Card>

      <View style={styles.footer}>
        <Icon name="info" size={16} color={theme.colors.textSecondary} />
        <Text style={styles.footerText}>
          Note: This is a demo version. Real Auth0 authentication will be
          implemented later.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 32,
  },
  headerIcon: {
    marginBottom: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    paddingHorizontal: 20,
  },
  loginCard: {
    borderRadius: 12,
    margin: 0,
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  statusIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    textAlign: 'left',
    flex: 1,
  },
  buttonContainer: {
    gap: 16,
  },
  loginButton: {
    marginBottom: 8,
  },
  loginButtonStyle: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  signUpButton: {
    marginBottom: 8,
  },
  signUpButtonStyle: {
    borderColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  backButton: {
    marginTop: 16,
  },
  backButtonText: {
    color: theme.colors.textSecondary,
  },
  footer: {
    marginTop: 24,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginLeft: 8,
  },
});

export default LoginScreen;
