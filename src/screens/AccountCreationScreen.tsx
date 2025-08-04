import { useNavigation } from '@react-navigation/native';
import { Button, Card, Icon, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';
import authService from '../services/authService';
import { useUserStore } from '../stores/userStore';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthdate: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  birthdate?: string;
}

const AccountCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const { setUser, setAuthenticating, clearAuthError } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthdate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    console.log('🔍 Starting form validation...');
    console.log('📝 Current form data:', formData);

    const newErrors: FormErrors = {};

    // First Name validation
    console.log('🔍 Validating first name:', formData.firstName);
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      console.log('❌ First name validation failed: required');
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
      console.log('❌ First name validation failed: too short');
    } else {
      console.log('✅ First name validation passed');
    }

    // Last Name validation
    console.log('🔍 Validating last name:', formData.lastName);
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      console.log('❌ Last name validation failed: required');
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
      console.log('❌ Last name validation failed: too short');
    } else {
      console.log('✅ Last name validation passed');
    }

    // Email validation
    console.log('🔍 Validating email:', formData.email);
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      console.log('❌ Email validation failed: required');
    } else if (!/\S+@\S+\.\S/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
      console.log('❌ Email validation failed: invalid format');
    } else {
      console.log('✅ Email validation passed');
    }

    // Password validation
    console.log('🔍 Validating password:', formData.password);
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
      console.log('❌ Password validation failed: required');
    } else if (formData.password.trim().length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
      console.log('❌ Password validation failed: too short');
    } else if (!/(?=.*[a-z])/.test(formData.password)) {
      newErrors.password =
        'Password must contain at least one lowercase letter';
      console.log('❌ Password validation failed: missing lowercase');
    } else if (!/(?=.*[A-Z])/.test(formData.password)) {
      newErrors.password =
        'Password must contain at least one uppercase letter';
      console.log('❌ Password validation failed: missing uppercase');
    } else if (!/(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one number';
      console.log('❌ Password validation failed: missing number');
    } else if (!/(?=.*[@$!%*?&])/.test(formData.password)) {
      newErrors.password =
        'Password must contain at least one special character (@$!%*?&)';
      console.log('❌ Password validation failed: missing special character');
    } else {
      console.log('✅ Password validation passed');
    }

    // Confirm Password validation
    console.log('🔍 Validating confirm password:', formData.confirmPassword);
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
      console.log('❌ Confirm password validation failed: required');
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      console.log(
        '❌ Confirm password validation failed: passwords do not match'
      );
    } else {
      console.log('✅ Confirm password validation passed');
    }

    // Birthdate validation
    console.log('🔍 Validating birthdate:', formData.birthdate);
    if (!formData.birthdate.trim()) {
      newErrors.birthdate = 'Birthdate is required';
      console.log('❌ Birthdate validation failed: required');
    } else {
      const birthdateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!birthdateRegex.test(formData.birthdate)) {
        newErrors.birthdate = 'Birthdate must be in YYYY-MM-DD format';
        console.log('❌ Birthdate validation failed: invalid format');
      } else {
        const birthDate = new Date(formData.birthdate);
        const currentDate = new Date();
        const minDate = new Date('1900-01-01');

        if (birthDate < minDate || birthDate > currentDate) {
          newErrors.birthdate =
            'Birthdate must be between 1900 and current year';
          console.log('❌ Birthdate validation failed: out of range');
        } else {
          // Check if user is at least 18 years old
          let age = currentDate.getFullYear() - birthDate.getFullYear();
          const monthDiff = currentDate.getMonth() - birthDate.getMonth();
          if (
            monthDiff < 0 ||
            (monthDiff === 0 && currentDate.getDate() < birthDate.getDate())
          ) {
            age--;
          }
          if (age < 18) {
            newErrors.birthdate = 'You must be at least 18 years old';
            console.log('❌ Birthdate validation failed: under 18');
          } else {
            console.log('✅ Birthdate validation passed');
          }
        }
      }
    }

    console.log(
      '🔍 Validation complete. Errors found:',
      Object.keys(newErrors)
    );
    console.log('📋 Error details:', newErrors);

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    console.log('🎯 Form validation result:', isValid ? 'PASSED' : 'FAILED');

    return isValid;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const getFormProgress = (): number => {
    const fields = [
      'firstName',
      'lastName',
      'email',
      'password',
      'confirmPassword',
      'birthdate',
    ];
    const filledFields = fields.filter(field => {
      const value = formData[field as keyof FormData];
      return value && value.toString().trim() !== '';
    });
    return Math.round((filledFields.length / fields.length) * 100);
  };

  const handleSubmit = async () => {
    console.log('🔵 handleSubmit called');

    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }

    console.log('✅ Form validation passed');
    console.log('📝 Form data:', formData);

    setIsLoading(true);
    clearAuthError();

    try {
      console.log('🔄 Setting authenticating state...');
      setAuthenticating(true);

      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        birthdate: formData.birthdate.trim(),
        email: formData.email.trim(),
        password: formData.password.trim(),
      };

      console.log('📤 Calling authService.createAccount with data:', userData);

      const result = await authService.createAccount(userData);

      console.log('📥 authService.createAccount result:', result);

      if (result.success && result.user) {
        console.log(
          '✅ Account creation successful, setting user and navigating'
        );
        setUser(result.user);
        navigation.navigate('Main' as never);
      } else {
        console.log('❌ Account creation failed:', result.error);
        Alert.alert(
          'Account Creation Failed',
          result.error?.message || 'Failed to create account. Please try again.'
        );
      }
    } catch (error) {
      console.error('💥 Account creation error:', error);
      console.error('💥 Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : 'No stack trace',
        error: error,
      });
      Alert.alert('Error', 'Failed to create account. Please try again.');
    } finally {
      console.log('🏁 Setting loading and authenticating to false');
      setIsLoading(false);
      setAuthenticating(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text h3 style={styles.title}>
          Create Your Account
        </Text>
        <Text style={styles.subtitle}>
          Tell us about yourself to get started with your migration journey
        </Text>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${getFormProgress()}%` }]}
            />
          </View>
          <Text style={styles.progressText}>{getFormProgress()}% Complete</Text>
        </View>
      </View>

      <Card containerStyle={styles.formCard}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <Input
            label="First Name"
            value={formData.firstName}
            onChangeText={value => handleInputChange('firstName', value)}
            errorMessage={errors.firstName}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            leftIcon={
              <Icon name="person" size={20} color={theme.colors.primary} />
            }
          />

          <Input
            label="Last Name"
            value={formData.lastName}
            onChangeText={value => handleInputChange('lastName', value)}
            errorMessage={errors.lastName}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            leftIcon={
              <Icon name="person" size={20} color={theme.colors.primary} />
            }
          />

          <Input
            label="Email"
            value={formData.email}
            onChangeText={value => handleInputChange('email', value)}
            errorMessage={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            leftIcon={
              <Icon name="email" size={20} color={theme.colors.primary} />
            }
          />

          <Input
            label="Birthdate"
            value={formData.birthdate}
            onChangeText={value => handleInputChange('birthdate', value)}
            errorMessage={errors.birthdate}
            keyboardType="numeric"
            containerStyle={styles.inputContainer}
            placeholder="YYYY-MM-DD"
            leftIcon={
              <Icon name="cake" size={20} color={theme.colors.primary} />
            }
          />

          <Text style={styles.helpText}>
            Format: YYYY-MM-DD (e.g., 1990-01-15)
          </Text>
          <Input
            label="Password"
            value={formData.password}
            onChangeText={value => handleInputChange('password', value)}
            errorMessage={errors.password}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            leftIcon={
              <Icon name="lock" size={20} color={theme.colors.primary} />
            }
          />

          <Text style={styles.helpText}>
            Password must contain: 8+ characters, uppercase, lowercase, number,
            and special character (@$!%*?&)
          </Text>

          <Input
            label="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={value => handleInputChange('confirmPassword', value)}
            errorMessage={errors.confirmPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            leftIcon={
              <Icon name="lock" size={20} color={theme.colors.primary} />
            }
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            title="Create Account"
            onPress={handleSubmit}
            loading={isLoading}
            disabled={isLoading}
            containerStyle={styles.submitButton}
            buttonStyle={styles.submitButtonStyle}
            icon={{
              name: 'person-add',
              color: '#FFFFFF',
              size: 16,
            }}
          />

          <Button
            title="Back to Welcome"
            type="outline"
            onPress={() => navigation.goBack()}
            containerStyle={styles.backButton}
            buttonStyle={styles.backButtonStyle}
            icon={{
              name: 'arrow-back',
              color: theme.colors.primary,
              size: 16,
            }}
          />
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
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
  progressContainer: {
    marginTop: 16,
    width: '100%',
    paddingHorizontal: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  formCard: {
    borderRadius: 12,
    margin: 0,
  },
  formSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: theme.colors.textPrimary,
  },
  inputContainer: {
    marginBottom: 16,
  },
  buttonContainer: {
    gap: 12,
    marginTop: 8,
  },
  submitButton: {
    marginBottom: 8,
  },
  submitButtonStyle: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  backButton: {
    marginBottom: 8,
  },
  backButtonStyle: {
    borderColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  helpText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
    paddingHorizontal: 16,
  },
});

export default AccountCreationScreen;
