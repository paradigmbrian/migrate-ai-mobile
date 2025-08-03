import { useNavigation } from '@react-navigation/native';
import { Button, Card, Icon, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { theme } from '../constants/theme';
import authService from '../services/authService';
import { useUserStore } from '../stores/userStore';
import { MaritalStatus } from '../types';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: string;
  maritalStatus: MaritalStatus | '';
  profession: string;
  dependents: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  age?: string;
  maritalStatus?: string;
  profession?: string;
  dependents?: string;
}

const MARITAL_STATUS_OPTIONS: { value: MaritalStatus; label: string }[] = [
  { value: 'single', label: 'Single' },
  { value: 'married', label: 'Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
];

const AccountCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const { setUser, setAuthenticating, clearAuthError } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showMaritalDropdown, setShowMaritalDropdown] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    maritalStatus: '',
    profession: '',
    dependents: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // First Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    // Last Name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    // Password validation
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.trim().length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    // Confirm Password validation
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Age validation
    if (!formData.age.trim()) {
      newErrors.age = 'Age is required';
    } else {
      const age = parseInt(formData.age);
      if (isNaN(age) || age < 18 || age > 100) {
        newErrors.age = 'Age must be between 18 and 100';
      }
    }

    // Marital Status validation
    if (!formData.maritalStatus.trim()) {
      newErrors.maritalStatus = 'Marital status is required';
    }

    // Profession validation
    if (!formData.profession.trim()) {
      newErrors.profession = 'Profession is required';
    }

    // Dependents validation
    if (!formData.dependents.trim()) {
      newErrors.dependents = 'Number of dependents is required';
    } else {
      const dependents = parseInt(formData.dependents);
      if (isNaN(dependents) || dependents < 0) {
        newErrors.dependents = 'Dependents must be a positive number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleMaritalStatusSelect = (status: MaritalStatus) => {
    setFormData(prev => ({ ...prev, maritalStatus: status }));
    setShowMaritalDropdown(false);
    if (errors.maritalStatus) {
      setErrors(prev => ({ ...prev, maritalStatus: undefined }));
    }
  };

  const getMaritalStatusLabel = (value: MaritalStatus | ''): string => {
    if (!value) return '';
    const option = MARITAL_STATUS_OPTIONS.find(opt => opt.value === value);
    return option ? option.label : '';
  };

  const getFormProgress = (): number => {
    const fields = [
      'firstName',
      'lastName',
      'email',
      'password',
      'confirmPassword',
      'age',
      'maritalStatus',
      'profession',
      'dependents',
    ];
    const filledFields = fields.filter(field => {
      const value = formData[field as keyof FormData];
      return value && value.toString().trim() !== '';
    });
    return Math.round((filledFields.length / fields.length) * 100);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    clearAuthError();

    try {
      setAuthenticating(true);

      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        age: parseInt(formData.age),
        maritalStatus: formData.maritalStatus as MaritalStatus,
        profession: formData.profession.trim(),
        dependents: parseInt(formData.dependents),
        email: formData.email.trim(),
        password: formData.password.trim(),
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

      const result = await authService.createAccount(userData);

      if (result.success && result.user) {
        setUser(result.user);
        navigation.navigate('Main' as never);
      } else {
        Alert.alert(
          'Account Creation Failed',
          result.error?.message || 'Failed to create account. Please try again.'
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to create account. Please try again.');
      console.error('Account creation error:', error);
    } finally {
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

          <Input
            label="Age"
            value={formData.age}
            onChangeText={value => handleInputChange('age', value)}
            errorMessage={errors.age}
            keyboardType="numeric"
            containerStyle={styles.inputContainer}
            placeholder="18-100"
            leftIcon={
              <Icon name="cake" size={20} color={theme.colors.primary} />
            }
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Additional Information</Text>

          {/* Marital Status Dropdown */}
          <View style={styles.dropdownContainer}>
            <Text style={styles.inputLabel}>Marital Status</Text>
            <TouchableOpacity
              style={[
                styles.dropdownButton,
                errors.maritalStatus && styles.dropdownError,
              ]}
              onPress={() => setShowMaritalDropdown(!showMaritalDropdown)}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !formData.maritalStatus && styles.placeholderText,
                ]}
              >
                {formData.maritalStatus
                  ? getMaritalStatusLabel(formData.maritalStatus)
                  : 'Select your marital status'}
              </Text>
              <Icon
                name={
                  showMaritalDropdown
                    ? 'keyboard-arrow-up'
                    : 'keyboard-arrow-down'
                }
                size={24}
                color={theme.colors.primary}
              />
            </TouchableOpacity>

            {showMaritalDropdown && (
              <View style={styles.dropdownOptions}>
                {MARITAL_STATUS_OPTIONS.map(option => (
                  <TouchableOpacity
                    key={option.value}
                    style={styles.dropdownOption}
                    onPress={() => handleMaritalStatusSelect(option.value)}
                  >
                    <Text style={styles.dropdownOptionText}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {errors.maritalStatus && (
              <Text style={styles.errorText}>{errors.maritalStatus}</Text>
            )}
          </View>

          <Input
            label="Profession"
            value={formData.profession}
            onChangeText={value => handleInputChange('profession', value)}
            errorMessage={errors.profession}
            autoCapitalize="words"
            containerStyle={styles.inputContainer}
            placeholder="e.g., Software Engineer, Teacher, etc."
            leftIcon={
              <Icon name="work" size={20} color={theme.colors.primary} />
            }
          />

          <Input
            label="Number of Dependents"
            value={formData.dependents}
            onChangeText={value => handleInputChange('dependents', value)}
            errorMessage={errors.dependents}
            keyboardType="numeric"
            containerStyle={styles.inputContainer}
            placeholder="0, 1, 2, 3+"
            leftIcon={
              <Icon
                name="family-restroom"
                size={20}
                color={theme.colors.primary}
              />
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
  dropdownContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  dropdownError: {
    borderColor: '#EF4444',
  },
  dropdownText: {
    fontSize: 16,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  dropdownOptions: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    marginTop: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 1000,
  },
  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  errorText: {
    fontSize: 14,
    color: '#EF4444',
    marginTop: 4,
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
});

export default AccountCreationScreen;
