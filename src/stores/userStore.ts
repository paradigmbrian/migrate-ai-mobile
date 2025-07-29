import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, OnboardingFormData } from '../types';

// Authentication error types
export interface AuthError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Session management types
export interface SessionData {
  sessionId: string;
  createdAt: Date;
  lastActivity: Date;
  expiresAt: Date;
  isActive: boolean;
}

interface UserState {
  // User data
  user: UserProfile | null;
  isAuthenticated: boolean;
  isOnboardingComplete: boolean;

  // Session management
  session: SessionData | null;
  isSessionValid: boolean;
  lastActivity: Date | null;

  // Loading states
  isLoading: boolean;
  isUpdating: boolean;
  isAuthenticating: boolean;

  // Error handling
  authError: AuthError | null;

  // Actions
  setUser: (user: UserProfile) => void;
  createUser: (userData: Partial<UserProfile>) => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
  completeOnboarding: (formData: OnboardingFormData) => void;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  updateLastActivity: () => void;
  clearAuthError: () => void;
  setLoading: (loading: boolean) => void;
  setUpdating: (updating: boolean) => void;
  setAuthenticating: (authenticating: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isOnboardingComplete: false,
      session: null,
      isSessionValid: false,
      lastActivity: null,
      isLoading: false,
      isUpdating: false,
      isAuthenticating: false,
      authError: null,

      // Actions
      setUser: (user: UserProfile) => {
        const now = new Date();
        const session: SessionData = {
          sessionId: `session_${Date.now()}`,
          createdAt: now,
          lastActivity: now,
          expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000), // 24 hours
          isActive: true,
        };

        set({
          user,
          isAuthenticated: true,
          isOnboardingComplete: true,
          session,
          isSessionValid: true,
          lastActivity: now,
          authError: null,
        });
      },

      createUser: async (userData: Partial<UserProfile>) => {
        try {
          set({ isAuthenticating: true, authError: null });

          const now = new Date();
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
            createdAt: now,
            updatedAt: now,
          };

          const session: SessionData = {
            sessionId: `session_${Date.now()}`,
            createdAt: now,
            lastActivity: now,
            expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000), // 24 hours
            isActive: true,
          };

          set({
            user: newUser,
            isAuthenticated: true,
            isOnboardingComplete: false, // User needs to complete onboarding
            session,
            isSessionValid: true,
            lastActivity: now,
            authError: null,
          });
        } catch (error) {
          const authError: AuthError = {
            code: 'USER_CREATION_FAILED',
            message: 'Failed to create user account',
            details: {
              error: error instanceof Error ? error.message : 'Unknown error',
            },
          };
          set({ authError });
          throw error;
        } finally {
          set({ isAuthenticating: false });
        }
      },

      updateUser: async (updates: Partial<UserProfile>) => {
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

      logout: async () => {
        set({
          user: null,
          isAuthenticated: false,
          isOnboardingComplete: false,
          session: null,
          isSessionValid: false,
          lastActivity: null,
          authError: null,
        });
      },

      refreshSession: async () => {
        const currentSession = get().session;
        if (currentSession && currentSession.isActive) {
          const now = new Date();
          const newSession: SessionData = {
            ...currentSession,
            lastActivity: now,
            expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000), // 24 hours
          };
          set({
            session: newSession,
            isSessionValid: true,
            lastActivity: now,
          });
        }
      },

      updateLastActivity: () => {
        const now = new Date();
        set({ lastActivity: now });
      },

      clearAuthError: () => {
        set({ authError: null });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setUpdating: (updating: boolean) => {
        set({ isUpdating: updating });
      },

      setAuthenticating: (authenticating: boolean) => {
        set({ isAuthenticating: authenticating });
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isOnboardingComplete: state.isOnboardingComplete,
        session: state.session,
        isSessionValid: state.isSessionValid,
        lastActivity: state.lastActivity,
        authError: null, // Don't persist errors
      }),
      onRehydrateStorage: () => state => {
        if (state) {
          // Convert date strings back to Date objects for user
          if (state.user) {
            state.user = {
              ...state.user,
              createdAt: new Date(state.user.createdAt),
              updatedAt: new Date(state.user.updatedAt),
            };
          }

          // Convert date strings back to Date objects for session
          if (state.session) {
            state.session = {
              ...state.session,
              createdAt: new Date(state.session.createdAt),
              lastActivity: new Date(state.session.lastActivity),
              expiresAt: new Date(state.session.expiresAt),
            };
          }

          // Convert lastActivity date string back to Date object
          if (state.lastActivity) {
            state.lastActivity = new Date(state.lastActivity);
          }
        }
      },
    }
  )
);
