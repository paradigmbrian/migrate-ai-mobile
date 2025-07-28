import { ChecklistItem, Priority } from '../types';

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidAge = (age: number): boolean => {
  return age >= 0 && age <= 120;
};

export const isValidName = (name: string): boolean => {
  return name.trim().length >= 2 && name.trim().length <= 50;
};

// Formatting utilities
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatDuration = (days: number): string => {
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  if (days < 30) return `${Math.floor(days / 7)} weeks`;
  if (days < 365) return `${Math.floor(days / 30)} months`;
  return `${Math.floor(days / 365)} years`;
};

// Progress calculation utilities
export const calculateProgress = (items: ChecklistItem[]): number => {
  if (items.length === 0) return 0;
  const completedItems = items.filter(item => item.isCompleted).length;
  return Math.round((completedItems / items.length) * 100);
};

export const calculateEstimatedCompletionTime = (
  items: ChecklistItem[]
): number => {
  const incompleteItems = items.filter(item => !item.isCompleted);
  return incompleteItems.reduce((total, item) => total + item.estimatedTime, 0);
};

// Priority utilities
export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'critical':
      return '#EF4444'; // error color
    case 'high':
      return '#F59E0B'; // warning color
    case 'medium':
      return '#3B82F6'; // primary color
    case 'low':
      return '#10B981'; // success color
    default:
      return '#6B7280'; // grey color
  }
};

export const getPriorityLabel = (priority: Priority): string => {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
};

// Array utilities
export const groupBy = <T, K extends string | number | symbol>(
  array: T[],
  key: (item: T) => K
): Record<K, T[]> => {
  return array.reduce(
    (groups, item) => {
      const group = key(item);
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(item);
      return groups;
    },
    {} as Record<K, T[]>
  );
};

// String utilities
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncate = (str: string, length: number): string => {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};

// Async utilities
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Error handling utilities
export const handleError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unexpected error occurred';
};
