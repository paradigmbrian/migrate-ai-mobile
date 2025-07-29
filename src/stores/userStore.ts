import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, OnboardingFormData } from '../types';

interface UserState {
  // User data
  user: UserProfile | null;
  isAuthenticated: boolean;
  isOnboardingComplete: boolean;

  // Loading states
  isLoading: boolean;
  isUpdating: boolean;

  // Actions
  setUser: (user: UserProfile) => void;
  createUser: (userData: Partial<UserProfile>) => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => void;
  completeOnboarding: (formData: OnboardingFormData) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setUpdating: (updating: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isOnboardingComplete: false,
      isLoading: false,
      isUpdating: false,

      // Actions
      setUser: (user: UserProfile) => {
        set({
          user,
          isAuthenticated: true,
          isOnboardingComplete: true,
        });
      },

      createUser: async (userData: Partial<UserProfile>) => {
        const newUser: UserProfile = {
          id: `user_${Date.now()}`,
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          originCountry: userData.originCountry || {
            code: '',
            name: '',
            flag: '',
            region: '',
          },
          destinationCountry: userData.destinationCountry || {
            code: '',
            name: '',
            flag: '',
            region: '',
          },
          reasonForMoving: userData.reasonForMoving || '',
          age: userData.age,
          maritalStatus: userData.maritalStatus,
          profession: userData.profession,
          dependents: userData.dependents,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set({
          user: newUser,
          isAuthenticated: true,
          isOnboardingComplete: false, // User needs to complete onboarding
        });
      },

      updateUser: (updates: Partial<UserProfile>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: {
              ...currentUser,
              ...updates,
              updatedAt: new Date(),
            },
          });
        }
      },

      completeOnboarding: (formData: OnboardingFormData) => {
        // In a real app, this would call an API to create the user
        const newUser: UserProfile = {
          id: `user_${Date.now()}`,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          originCountry: {
            code: formData.originCountry,
            name: '',
            flag: '',
            region: '',
          }, // Will be populated from API
          destinationCountry: {
            code: formData.destinationCountry,
            name: '',
            flag: '',
            region: '',
          }, // Will be populated from API
          reasonForMoving: formData.reasonForMoving,
          age: formData.age,
          maritalStatus: formData.maritalStatus,
          profession: formData.profession,
          dependents: formData.dependents || 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set({
          user: newUser,
          isAuthenticated: true,
          isOnboardingComplete: true,
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isOnboardingComplete: false,
        });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setUpdating: (updating: boolean) => {
        set({ isUpdating: updating });
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isOnboardingComplete: state.isOnboardingComplete,
      }),
      onRehydrateStorage: () => state => {
        if (state && state.user) {
          // Convert date strings back to Date objects
          state.user = {
            ...state.user,
            createdAt: new Date(state.user.createdAt),
            updatedAt: new Date(state.user.updatedAt),
          };
        }
      },
    }
  )
);
