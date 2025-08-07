import { Button, Card, Input, Text } from '@rneui/themed';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ProfileUpdateData } from '../services/profileService';

interface ProfileEditFormProps {
  initialData: {
    firstName: string;
    lastName: string;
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
    firstName: initialData.firstName || '',
    lastName: initialData.lastName || '',
    email: initialData.email || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await onSave({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim() || undefined,
      });
    } catch (error) {
      console.error('Profile update error:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <Text style={styles.title}>Edit Profile</Text>
        <Text style={styles.subtitle}>Update your personal information</Text>

        <View style={styles.formSection}>
          <Input
            label="First Name *"
            value={formData.firstName}
            onChangeText={text => {
              handleInputChange('firstName', text);
              clearFieldError('firstName');
            }}
            errorMessage={errors.firstName}
            disabled={isLoading}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            inputContainerStyle={styles.inputContainerStyle}
          />

          <Input
            label="Last Name *"
            value={formData.lastName}
            onChangeText={text => {
              handleInputChange('lastName', text);
              clearFieldError('lastName');
            }}
            errorMessage={errors.lastName}
            disabled={isLoading}
            autoCapitalize="words"
            autoCorrect={false}
            containerStyle={styles.inputContainer}
            inputContainerStyle={styles.inputContainerStyle}
          />

          <Input
            label="Email"
            value={formData.email}
            onChangeText={text => {
              handleInputChange('email', text);
              clearFieldError('email');
            }}
            errorMessage={errors.email}
            disabled={isLoading}
            autoCapitalize="none"
            keyboardType="email-address"
            containerStyle={styles.inputContainer}
            inputContainerStyle={styles.inputContainerStyle}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={isLoading}
            disabled={isLoading}
            buttonStyle={styles.saveButton}
            titleStyle={styles.saveButtonText}
          />

          <Button
            title="Cancel"
            onPress={onCancel}
            type="outline"
            disabled={isLoading}
            buttonStyle={styles.cancelButton}
            titleStyle={styles.cancelButtonText}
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
    marginBottom: 8,
    color: '#1F2937', // Darker title color
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  formSection: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 12,
  },
  inputContainerStyle: {
    borderBottomWidth: 0, // Remove border
    paddingBottom: 0, // Remove padding
  },
  inputLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
  },
  dateIcon: {
    marginRight: 8,
  },
  dateInputText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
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
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
});

export default ProfileEditForm;
