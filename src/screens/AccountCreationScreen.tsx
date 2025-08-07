import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { Button, Card, Icon, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import * as yup from 'yup';
import PasswordStrengthIndicator from '../components/PasswordStrengthIndicator';
import { theme } from '../constants/theme';
import authService from '../services/authService';
import { useUserStore } from '../stores/userStore';
import { validatePassword } from '../utils/passwordValidation';

// Custom password validation for Yup
const passwordValidation = yup
  .string()
  .test('password', 'Invalid password', function (value) {
    if (!value) return this.createError({ message: 'Password is required' });

    const validation = validatePassword(value);
    if (!validation.isValid) {
      return this.createError({ message: validation.errors[0] });
    }

    return true;
  });

// Form validation schema
const validationSchema = yup.object({
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),
  password: passwordValidation.required('Password is required'),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});

type FormData = yup.InferType<typeof validationSchema>;

const AccountCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const { setUser, setAuthenticating, clearAuthError } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const watchedPassword = watch('password');

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    clearAuthError();

    try {
      const response = await authService.createAccount({
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
      });

      if (response.success) {
        setUser(response.user);
        setAuthenticating(false);
        navigation.navigate('Main' as never);
      } else {
        Alert.alert(
          'Sign Up Failed',
          response.error?.message || 'An error occurred during sign up'
        );
      }
    } catch (error) {
      console.error('Sign up error:', error);
      Alert.alert('Sign Up Failed', 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Card containerStyle={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Join MigrateAI to start your immigration journey
        </Text>

        <Controller
          control={control}
          name="firstName"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="First Name *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              errorMessage={errors.firstName?.message}
              autoCapitalize="words"
              autoCorrect={false}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              leftIcon={
                <Icon name="person" size={20} color={theme.colors.primary} />
              }
            />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Last Name *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              errorMessage={errors.lastName?.message}
              autoCapitalize="words"
              autoCorrect={false}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              leftIcon={
                <Icon name="person" size={20} color={theme.colors.primary} />
              }
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Email *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              errorMessage={errors.email?.message}
              autoCapitalize="none"
              autoCorrect={false}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              leftIcon={
                <Icon name="email" size={20} color={theme.colors.primary} />
              }
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <Input
                label="Password *"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                errorMessage={errors.password?.message}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                containerStyle={styles.inputContainer}
                inputContainerStyle={styles.inputContainerStyle}
                leftIcon={
                  <Icon name="lock" size={20} color={theme.colors.primary} />
                }
              />
              <PasswordStrengthIndicator password={watchedPassword} />
            </View>
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Confirm Password *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              errorMessage={errors.confirmPassword?.message}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              leftIcon={
                <Icon name="lock" size={20} color={theme.colors.primary} />
              }
            />
          )}
        />

        <View style={styles.buttonContainer}>
          <Button
            title="Create Account"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading || !isValid}
            buttonStyle={styles.primaryButton}
            titleStyle={styles.buttonText}
          />

          <Button
            title="Already have an account? Sign In"
            onPress={() => navigation.navigate('Login' as never)}
            type="clear"
            disabled={isLoading}
            titleStyle={styles.linkButtonText}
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
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 12,
    margin: 0,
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
  inputContainer: {
    marginBottom: 16,
  },
  inputContainerStyle: {
    borderBottomWidth: 0, // Remove default border
  },
  buttonContainer: {
    gap: 12,
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButtonText: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AccountCreationScreen;
