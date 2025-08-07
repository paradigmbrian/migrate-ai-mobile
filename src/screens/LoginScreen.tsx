import { useNavigation } from '@react-navigation/native';
import { Button, Card, Icon, Input, Text } from '@rneui/themed';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';
import authService from '../services/authService';
import { useUserStore } from '../stores/userStore';

const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const {
    user,
    isAuthenticated,
    setUserAndSession,
    setAuthenticating,
    clearAuthError,
  } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Check if user already exists in local storage
    if (user && isAuthenticated) {
      // User exists, navigate to main app
      navigation.navigate('Main' as never);
    }
  }, [user, isAuthenticated, navigation]);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }

    console.log('🔵 LoginScreen.handleLogin called');
    setIsLoading(true);
    clearAuthError();

    try {
      setAuthenticating(true);

      const result = await authService.login({ email, password });
      console.log('📥 Login result:', {
        success: result.success,
        hasUser: !!result.user,
        hasSession: !!result.session,
        sessionId: result.session?.sessionId?.substring(0, 20) + '...',
      });

      if (result.success) {
        console.log('✅ Login successful, calling setUserAndSession');
        setUserAndSession(result.user, result.session);
        navigation.navigate('Main' as never);
      } else {
        console.log('❌ Login failed:', result.error);
        Alert.alert(
          'Login Failed',
          result.error?.message || 'Login failed. Please try again.'
        );
      }
    } catch (error) {
      console.error('💥 Login error:', error);
      Alert.alert('Error', 'Failed to log in. Please try again.');
    } finally {
      setIsLoading(false);
      setAuthenticating(false);
    }
  };

  const handleDemoLogin = async () => {
    console.log('🔵 LoginScreen.handleDemoLogin called');
    setIsDemoLoading(true);
    clearAuthError();

    try {
      setAuthenticating(true);

      const result = await authService.demoLogin();
      console.log('📥 Demo login result:', {
        success: result.success,
        hasUser: !!result.user,
        hasSession: !!result.session,
      });

      if (result.success) {
        console.log('✅ Demo login successful, calling setUserAndSession');
        setUserAndSession(result.user, result.session);
        navigation.navigate('Main' as never);
      } else {
        console.log('❌ Demo login failed:', result.error);
        Alert.alert(
          'Demo Login Failed',
          result.error?.message || 'Demo login failed. Please try again.'
        );
      }
    } catch (error) {
      console.error('💥 Demo login error:', error);
      Alert.alert(
        'Error',
        'Failed to log in with demo account. Please try again.'
      );
    } finally {
      setIsDemoLoading(false);
      setAuthenticating(false);
    }
  };

  const handleSignUpInstead = () => {
    navigation.navigate('AccountCreation' as never);
  };

  return (
    <View style={styles.container}>
      <Card containerStyle={styles.card}>
        <Card.Title style={styles.title}>Welcome Back</Card.Title>
        <Card.Divider />

        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          leftIcon={
            <Icon name="email" size={20} color={theme.colors.gray500} />
          }
          disabled={isLoading || isDemoLoading}
          inputContainerStyle={styles.inputContainerStyle}
        />

        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          leftIcon={<Icon name="lock" size={20} color={theme.colors.gray500} />}
          disabled={isLoading || isDemoLoading}
          inputContainerStyle={styles.inputContainerStyle}
        />

        <Button
          title="Sign In"
          onPress={handleLogin}
          loading={isLoading}
          disabled={isDemoLoading}
          containerStyle={styles.buttonContainer}
        />

        <Text style={styles.orText}>or</Text>

        <Button
          title="Try Demo Account"
          onPress={handleDemoLogin}
          loading={isDemoLoading}
          disabled={isLoading}
          type="outline"
          containerStyle={styles.buttonContainer}
        />

        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account? </Text>
          <Text style={styles.signUpLink} onPress={handleSignUpInstead}>
            Sign up
          </Text>
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  inputContainer: {
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 8,
    marginBottom: 8,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 16,
    color: theme.colors.gray300,
    fontSize: 16,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  signUpText: {
    color: theme.colors.gray400,
    fontSize: 14,
  },
  signUpLink: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  inputContainerStyle: {
    borderBottomWidth: 0,
  },
});

export default LoginScreen;
