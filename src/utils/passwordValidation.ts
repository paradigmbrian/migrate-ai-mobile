/**
 * Password validation utility for AWS Cognito requirements
 */

export interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
  requirements: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
    special: boolean;
  };
}

export const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  specialChars: '@$!%*?&',
};

export const validatePassword = (
  password: string
): PasswordValidationResult => {
  const errors: string[] = [];
  const requirements = {
    length: password.length >= PASSWORD_REQUIREMENTS.minLength,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: new RegExp(`[${PASSWORD_REQUIREMENTS.specialChars}]`).test(
      password
    ),
  };

  // Check each requirement
  if (!requirements.length) {
    errors.push(
      `Password must be at least ${PASSWORD_REQUIREMENTS.minLength} characters long`
    );
  }
  if (!requirements.uppercase) {
    errors.push('Password must contain at least one uppercase letter (A-Z)');
  }
  if (!requirements.lowercase) {
    errors.push('Password must contain at least one lowercase letter (a-z)');
  }
  if (!requirements.number) {
    errors.push('Password must contain at least one number (0-9)');
  }
  if (!requirements.special) {
    errors.push(
      `Password must contain at least one special character (${PASSWORD_REQUIREMENTS.specialChars})`
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    requirements,
  };
};

export const getPasswordStrength = (
  password: string
): 'weak' | 'medium' | 'strong' => {
  if (password.length === 0) return 'weak';

  const validation = validatePassword(password);
  const metRequirements = Object.values(validation.requirements).filter(
    Boolean
  ).length;

  if (metRequirements >= 4 && password.length >= 10) return 'strong';
  if (metRequirements >= 3 && password.length >= 8) return 'medium';
  return 'weak';
};

export const getPasswordStrengthColor = (
  strength: 'weak' | 'medium' | 'strong'
): string => {
  switch (strength) {
    case 'strong':
      return '#10B981'; // Green
    case 'medium':
      return '#F59E0B'; // Yellow
    case 'weak':
      return '#EF4444'; // Red
    default:
      return '#6B7280'; // Gray
  }
};

export const getPasswordStrengthText = (
  strength: 'weak' | 'medium' | 'strong'
): string => {
  switch (strength) {
    case 'strong':
      return 'Strong password';
    case 'medium':
      return 'Medium strength';
    case 'weak':
      return 'Weak password';
    default:
      return '';
  }
};
