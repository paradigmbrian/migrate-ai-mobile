import { useNavigation } from '@react-navigation/native';
import { Button, Icon, Text } from '@rneui/themed';
import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';
import authService from '../services/authService';
import { useUserStore } from '../stores/userStore';

const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { setUserAndSession, setAuthenticating, clearAuthError, clearAllData } =
    useUserStore();

  const handleSignUp = () => {
    navigation.navigate('AccountCreation' as never);
  };

  const handleLogIn = () => {
    navigation.navigate('Login' as never);
  };

  const handleDemoLogin = async () => {
    try {
      setAuthenticating(true);
      clearAuthError();

      const result = await authService.demoLogin();

      if (result.success) {
        setUserAndSession(result.user, result.session);
        navigation.navigate('Main' as never);
      } else {
        Alert.alert(
          'Demo Login Failed',
          result.error?.message || 'Demo login failed. Please try again.'
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to log in with demo account. Please try again.'
      );
      console.error('Demo login error:', error);
    } finally {
      setAuthenticating(false);
    }
  };

  const handleClearData = () => {
    clearAllData();
    Alert.alert('Debug', 'All stored data cleared. Please restart the app.');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Icon
          name="flight"
          size={80}
          color={theme.colors.primary}
          style={styles.logo}
        />
        <Text h1 style={styles.title}>
          Welcome to MigrateAI
        </Text>
        <Text style={styles.subtitle}>
          Your personal migration companion. Get step-by-step guidance for your
          international move.
        </Text>
      </View>

      <View style={styles.featuresContainer}>
        <View style={styles.featureItem}>
          <Icon
            name="checklist"
            size={32}
            color={theme.colors.primary}
            style={styles.featureIcon}
          />
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Personalized Checklists</Text>
            <Text style={styles.featureDescription}>
              Get customized checklists based on your specific migration journey
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <Icon
            name="trending-up"
            size={32}
            color={theme.colors.primary}
            style={styles.featureIcon}
          />
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Track Progress</Text>
            <Text style={styles.featureDescription}>
              Monitor your migration progress and stay on track
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <Icon
            name="support-agent"
            size={32}
            color={theme.colors.primary}
            style={styles.featureIcon}
          />
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Expert Guidance</Text>
            <Text style={styles.featureDescription}>
              Access expert tips and resources for a smooth transition
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Sign Up"
          onPress={handleSignUp}
          containerStyle={styles.primaryButton}
          buttonStyle={styles.primaryButtonStyle}
        />

        <Button
          title="Log In"
          type="outline"
          onPress={handleLogIn}
          containerStyle={styles.secondaryButton}
          buttonStyle={styles.secondaryButtonStyle}
        />

        <Button
          title="Try Demo"
          type="clear"
          onPress={handleDemoLogin}
          containerStyle={styles.demoButton}
          titleStyle={styles.demoButtonText}
        />

        {/* Debug button - remove in production */}
        <Button
          title="🧹 Clear Stored Data (Debug)"
          type="clear"
          onPress={handleClearData}
          containerStyle={styles.debugButton}
          titleStyle={styles.debugButtonText}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 24,
    paddingBottom: 32,
    minHeight: '100%',
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 48,
  },
  logo: {
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    paddingHorizontal: 20,
  },
  featuresContainer: {
    marginBottom: 48,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  featureIcon: {
    marginRight: 16,
    marginTop: 4,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: theme.colors.textPrimary,
  },
  featureDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textSecondary,
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
    marginBottom: 8,
  },
  primaryButtonStyle: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  secondaryButton: {
    marginBottom: 8,
  },
  secondaryButtonStyle: {
    borderColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  demoButton: {
    marginTop: 16,
  },
  demoButtonText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  debugButton: {
    marginTop: 16,
  },
  debugButtonText: {
    color: theme.colors.error,
    fontWeight: '600',
  },
});

export default WelcomeScreen;
