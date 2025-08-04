import { Button, Card, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { ProfileUpdateData } from '../services/profileService';

interface ProfileEditFormProps {
  initialData: {
    firstName: string;
    lastName: string;
    birthdate?: string;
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

  return (
    <Card containerStyle={styles.card}>
      <Card.Title style={styles.title}>Edit Profile</Card.Title>

      <View style={styles.form}>
        <Input
          label="First Name"
          value={formData.firstName}
          onChangeText={text => {
            setFormData(prev => ({ ...prev, firstName: text }));
            if (errors.firstName) {
              setErrors(prev => ({ ...prev, firstName: '' }));
            }
          }}
          errorMessage={errors.firstName}
          disabled={isLoading}
          autoCapitalize="words"
          autoCorrect={false}
        />

        <Input
          label="Last Name"
          value={formData.lastName}
          onChangeText={text => {
            setFormData(prev => ({ ...prev, lastName: text }));
            if (errors.lastName) {
              setErrors(prev => ({ ...prev, lastName: '' }));
            }
          }}
          errorMessage={errors.lastName}
          disabled={isLoading}
          autoCapitalize="words"
          autoCorrect={false}
        />

        <Input
          label="Birthdate (Optional)"
          value={formData.birthdate}
          onChangeText={text => {
            setFormData(prev => ({ ...prev, birthdate: text }));
            if (errors.birthdate) {
              setErrors(prev => ({ ...prev, birthdate: '' }));
            }
          }}
          errorMessage={errors.birthdate}
          disabled={isLoading}
          placeholder="YYYY-MM-DD"
          keyboardType="numeric"
          maxLength={10}
        />

        <Text style={styles.helpText}>
          Format: YYYY-MM-DD (e.g., 1990-01-15)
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
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginHorizontal: 0,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  form: {
    marginBottom: 20,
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
