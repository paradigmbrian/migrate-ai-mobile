import { Icon } from '@rneui/themed';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  getPasswordStrength,
  getPasswordStrengthColor,
  getPasswordStrengthText,
  PASSWORD_REQUIREMENTS,
  validatePassword,
} from '../utils/passwordValidation';

interface PasswordStrengthIndicatorProps {
  password: string;
}

const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  password,
}) => {
  if (!password) return null;

  const validation = validatePassword(password);
  const strength = getPasswordStrength(password);
  const strengthColor = getPasswordStrengthColor(strength);
  const strengthText = getPasswordStrengthText(strength);

  return (
    <View style={styles.container}>
      {/* Password Strength Bar */}
      <View style={styles.strengthContainer}>
        <View style={styles.strengthBar}>
          <View
            style={[
              styles.strengthFill,
              {
                width: `${(Object.values(validation.requirements).filter(Boolean).length / 5) * 100}%`,
                backgroundColor: strengthColor,
              },
            ]}
          />
        </View>
        <Text style={[styles.strengthText, { color: strengthColor }]}>
          {strengthText}
        </Text>
      </View>

      {/* Requirements List */}
      <View style={styles.requirementsContainer}>
        <Text style={styles.requirementsTitle}>Password Requirements:</Text>
        <View style={styles.requirementItem}>
          <Icon
            name={
              validation.requirements.length
                ? 'check-circle'
                : 'radio-button-unchecked'
            }
            size={16}
            color={validation.requirements.length ? '#10B981' : '#6B7280'}
          />
          <Text style={styles.requirementText}>
            At least {PASSWORD_REQUIREMENTS.minLength} characters
          </Text>
        </View>
        <View style={styles.requirementItem}>
          <Icon
            name={
              validation.requirements.uppercase
                ? 'check-circle'
                : 'radio-button-unchecked'
            }
            size={16}
            color={validation.requirements.uppercase ? '#10B981' : '#6B7280'}
          />
          <Text style={styles.requirementText}>One uppercase letter (A-Z)</Text>
        </View>
        <View style={styles.requirementItem}>
          <Icon
            name={
              validation.requirements.lowercase
                ? 'check-circle'
                : 'radio-button-unchecked'
            }
            size={16}
            color={validation.requirements.lowercase ? '#10B981' : '#6B7280'}
          />
          <Text style={styles.requirementText}>One lowercase letter (a-z)</Text>
        </View>
        <View style={styles.requirementItem}>
          <Icon
            name={
              validation.requirements.number
                ? 'check-circle'
                : 'radio-button-unchecked'
            }
            size={16}
            color={validation.requirements.number ? '#10B981' : '#6B7280'}
          />
          <Text style={styles.requirementText}>One number (0-9)</Text>
        </View>
        <View style={styles.requirementItem}>
          <Icon
            name={
              validation.requirements.special
                ? 'check-circle'
                : 'radio-button-unchecked'
            }
            size={16}
            color={validation.requirements.special ? '#10B981' : '#6B7280'}
          />
          <Text style={styles.requirementText}>
            One special character ({PASSWORD_REQUIREMENTS.specialChars})
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 16,
  },
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginRight: 8,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: '600',
    minWidth: 80,
  },
  requirementsContainer: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  requirementsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  requirementText: {
    fontSize: 11,
    color: '#6B7280',
    marginLeft: 6,
  },
});

export default PasswordStrengthIndicator;
