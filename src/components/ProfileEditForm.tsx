import { Button, Card, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { ProfileUpdateData } from '../services/profileService';

interface ProfileEditFormProps {
  initialData: {
    firstName: string;
    lastName: string;
    birthdate?: string;
    email?: string;
  };
  onSave: (data: ProfileUpdateData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const ProfileEditForm: React.FC<ProfileEditFormProps> = ({
  initialData,
  onSave,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    firstName: initialData.firstName,
    lastName: initialData.lastName,
    birthdate: initialData.birthdate || '',
    email: initialData.email || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate first name
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length > 100) {
      newErrors.firstName = 'First name cannot exceed 100 characters';
    }

    // Validate last name
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length > 100) {
      newErrors.lastName = 'Last name cannot exceed 100 characters';
    }

    // Validate email
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Validate birthdate (optional but if provided, must be valid)
    if (formData.birthdate.trim()) {
      const birthdateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!birthdateRegex.test(formData.birthdate)) {
        newErrors.birthdate = 'Birthdate must be in YYYY-MM-DD format';
      } else {
        const birthDate = new Date(formData.birthdate);
        const currentDate = new Date();
        const minDate = new Date('1900-01-01');

        if (birthDate < minDate || birthDate > currentDate) {
          newErrors.birthdate =
            'Birthdate must be between 1900 and current year';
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
          }
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const updateData: ProfileUpdateData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        birthdate: formData.birthdate.trim() || undefined,
        email: formData.email.trim() || undefined,
      };

      await onSave(updateData);
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.', [
        { text: 'OK' },
      ]);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Changes',
      'Are you sure you want to cancel? Your changes will be lost.',
      [
        { text: 'Continue Editing', style: 'cancel' },
        { text: 'Cancel', style: 'destructive', onPress: onCancel },
      ]
    );
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <Card.Title style={styles.title}>Edit Profile</Card.Title>

        <View style={styles.form}>
          <Input
            label="First Name *"
            value={formData.firstName}
            onChangeText={text => {
              setFormData(prev => ({ ...prev, firstName: text }));
              clearFieldError('firstName');
            }}
            errorMessage={errors.firstName}
            disabled={isLoading}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
          />

          <Input
            label="Last Name *"
            value={formData.lastName}
            onChangeText={text => {
              setFormData(prev => ({ ...prev, lastName: text }));
              clearFieldError('lastName');
            }}
            errorMessage={errors.lastName}
            disabled={isLoading}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
          />

          <Input
            label="Email"
            value={formData.email}
            onChangeText={text => {
              setFormData(prev => ({ ...prev, email: text }));
              clearFieldError('email');
            }}
            errorMessage={errors.email}
            disabled={isLoading}
            autoCapitalize="none"
            keyboardType="email-address"
            containerStyle={styles.inputContainer}
          />

          <Input
            label="Birthdate (Optional)"
            value={formData.birthdate}
            onChangeText={text => {
              setFormData(prev => ({ ...prev, birthdate: text }));
              clearFieldError('birthdate');
            }}
            errorMessage={errors.birthdate}
            disabled={isLoading}
            placeholder="YYYY-MM-DD"
            keyboardType="numeric"
            maxLength={10}
            containerStyle={styles.inputContainer}
          />

          <Text style={styles.helpText}>
            Format: YYYY-MM-DD (e.g., 1990-01-15). Must be 18+ years old.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Cancel"
            onPress={handleCancel}
            type="outline"
            buttonStyle={styles.cancelButton}
            titleStyle={styles.cancelButtonText}
            disabled={isLoading}
          />
          <Button
            title={isLoading ? 'Saving...' : 'Save Changes'}
            onPress={handleSave}
            buttonStyle={styles.saveButton}
            disabled={isLoading}
            loading={isLoading}
          />
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // Light background for the whole screen
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#FFFFFF', // White card background
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#1F2937', // Darker title color
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 12,
  },
  helpText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: -8,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 12,
    backgroundColor: '#3B82F6',
  },
});

export default ProfileEditForm;
