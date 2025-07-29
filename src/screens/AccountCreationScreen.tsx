import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Button, Input, Card } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../stores/userStore';
import { theme } from '../constants/theme';
import { MaritalStatus } from '../types';

interface FormData {
  firstName: string;
  lastName: string;
  age: string;
  maritalStatus: MaritalStatus | '';
  profession: string;
  dependents: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  age?: string;
  maritalStatus?: string;
  profession?: string;
  dependents?: string;
}

// const MARITAL_STATUS_OPTIONS: MaritalStatus[] = [
//   'single',
//   'married',
//   'divorced',
//   'widowed',
// ];

const AccountCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const { createUser } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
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

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        age: parseInt(formData.age),
        maritalStatus: formData.maritalStatus as MaritalStatus,
        profession: formData.profession.trim(),
        dependents: parseInt(formData.dependents),
        email: '', // Will be added when we implement Auth0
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

      await createUser(userData);
      navigation.navigate('Main' as never);
    } catch (error) {
      Alert.alert('Error', 'Failed to create account. Please try again.');
      console.error('Account creation error:', error);
    } finally {
      setIsLoading(false);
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
          />

          <Input
            label="Last Name"
            value={formData.lastName}
            onChangeText={value => handleInputChange('lastName', value)}
            errorMessage={errors.lastName}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
          />

          <Input
            label="Age"
            value={formData.age}
            onChangeText={value => handleInputChange('age', value)}
            errorMessage={errors.age}
            keyboardType="numeric"
            containerStyle={styles.inputContainer}
            placeholder="18-100"
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Additional Information</Text>

          <Input
            label="Marital Status"
            value={formData.maritalStatus}
            onChangeText={value => handleInputChange('maritalStatus', value)}
            errorMessage={errors.maritalStatus}
            containerStyle={styles.inputContainer}
            placeholder="Select your marital status"
          />

          <Input
            label="Profession"
            value={formData.profession}
            onChangeText={value => handleInputChange('profession', value)}
            errorMessage={errors.profession}
            autoCapitalize="words"
            containerStyle={styles.inputContainer}
            placeholder="e.g., Software Engineer, Teacher, etc."
          />

          <Input
            label="Number of Dependents"
            value={formData.dependents}
            onChangeText={value => handleInputChange('dependents', value)}
            errorMessage={errors.dependents}
            keyboardType="numeric"
            containerStyle={styles.inputContainer}
            placeholder="0, 1, 2, 3+"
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
          />

          <Button
            title="Back to Welcome"
            type="outline"
            onPress={() => navigation.goBack()}
            containerStyle={styles.backButton}
            buttonStyle={styles.backButtonStyle}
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
});

export default AccountCreationScreen;
