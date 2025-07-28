// User Profile Types
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  age: number;
  maritalStatus: MaritalStatus;
  profession: string;
  dependents: number;
  originCountry: Country;
  destinationCountry: Country;
  createdAt: Date;
  updatedAt: Date;
}

export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed';

// Country Types
export interface Country {
  code: string;
  name: string;
  flag: string;
  region: string;
}

// Checklist Types
export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: ChecklistCategory;
  priority: Priority;
  isCompleted: boolean;
  estimatedTime: number; // in days
  requiredDocuments: string[];
  notes?: string;
  completedAt?: Date;
}

export type ChecklistCategory =
  | 'pre-departure'
  | 'arrival'
  | 'setup'
  | 'legal'
  | 'housing'
  | 'work'
  | 'healthcare'
  | 'education'
  | 'transportation';

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Checklist {
  id: string;
  userId: string;
  originCountry: Country;
  destinationCountry: Country;
  items: ChecklistItem[];
  progress: number; // 0-100
  totalItems: number;
  completedItems: number;
  estimatedCompletionTime: number; // in days
  createdAt: Date;
  updatedAt: Date;
}

// Navigation Types
export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  Checklist: { checklistId: string };
  Profile: undefined;
  Settings: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, unknown>;
}

// Form Types
export interface OnboardingFormData {
  originCountry: string;
  destinationCountry: string;
  firstName: string;
  lastName: string;
  age: number;
  maritalStatus: MaritalStatus;
  profession: string;
  dependents: number;
}

// Component Props Types (using React Native Elements)
export interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}
