// User Profile Types
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  birthdate?: string;
  maritalStatus?: MaritalStatus;
  profession?: string;
  dependents?: number;
  originCountry: Country;
  destinationCountry: Country;
  reasonForMoving: string;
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
  reasonForMoving: string;
  firstName: string;
  lastName: string;
  email: string;
  birthdate?: string;
  maritalStatus?: MaritalStatus;
  profession?: string;
  dependents?: number;
}

// Moving Reason Types
export interface MovingReason {
  id: string;
  label: string;
  icon: string;
  description?: string;
}

// Progress Tracking Types
export interface ProgressStats {
  totalChecklists: number;
  completedItems: number;
  totalItems: number;
  overallProgress: number;
  estimatedCompletionTime: number;
  efficiency: number;
}

// Achievement Types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'bronze' | 'silver' | 'gold' | 'platinum' | 'special';
  category: 'progress' | 'streak' | 'completion' | 'milestone' | 'special';
  unlockedAt?: Date;
  progress?: number; // 0-100 for progress-based achievements
  requiredValue?: number; // Required value to unlock
  currentValue?: number; // Current progress value
}

// Streak tracking types
export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate?: Date;
  weeklyCompletions: number; // Items completed this week
  monthlyCompletions: number; // Items completed this month
  dailyHistory: {
    date: Date;
    completed: boolean;
    count: number; // Number of items completed that day
  }[];
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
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
