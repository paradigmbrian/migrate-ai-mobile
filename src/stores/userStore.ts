import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import authService from '../services/authService';
import { ProfileStatus, ProfileUpdateData } from '../services/profileService';
import realtimeService, { ConnectionStatus } from '../services/realtimeService';
import { OnboardingFormData, UserProfile } from '../types';

export interface AuthError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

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

  // Profile management
  profileStatus: ProfileStatus | null;
  isProfileLoading: boolean;
  isProfileUpdating: boolean;

  // Real-time sync
  connectionStatus: ConnectionStatus | null;
  lastSyncTime: Date | null;
  pendingProfileChanges: ProfileUpdateData[];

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
  setUserAndSession: (user: UserProfile, session: SessionData) => void;
  createUser: (userData: Partial<UserProfile>) => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
  updateUserProfile: (updates: ProfileUpdateData) => Promise<void>;
  setProfileStatus: (status: ProfileStatus) => void;
  completeOnboarding: (formData: OnboardingFormData) => void;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  updateLastActivity: () => void;
  clearAuthError: () => void;
  setLoading: (loading: boolean) => void;
  setUpdating: (updating: boolean) => void;
  setAuthenticating: (authenticating: boolean) => void;
  setProfileLoading: (loading: boolean) => void;
  setProfileUpdating: (updating: boolean) => void;

  // Real-time actions
  setConnectionStatus: (status: ConnectionStatus) => void;
  addPendingChange: (change: ProfileUpdateData) => void;
  clearPendingChanges: () => void;
  setLastSyncTime: (time: Date) => void;
  startRealtimeSync: (userId: string, token: string) => void;
  stopRealtimeSync: () => void;

  // Cleanup method for app shutdown
  destroy: () => void;

  // Session validation on initialization
  validateStoredSession: () => void;

  // Debug function to clear all stored data
  clearAllData: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isOnboardingComplete: false,
      profileStatus: null,
      isProfileLoading: false,
      isProfileUpdating: false,
      connectionStatus: null,
      lastSyncTime: null,
      pendingProfileChanges: [],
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

        // Start real-time sync for the user
        if (user.id) {
          get().startRealtimeSync(user.id, session.sessionId);
        }
      },

      setUserAndSession: (user: UserProfile, session: SessionData) => {
        console.log('🔵 setUserAndSession called');
        console.log('👤 User:', { id: user.id, email: user.email });
        console.log('🔑 Session:', {
          sessionId: session.sessionId?.substring(0, 20) + '...',
          isActive: session.isActive,
        });

        const now = new Date();

        set({
          user,
          isAuthenticated: true,
          isOnboardingComplete: true,
          session,
          isSessionValid: true,
          lastActivity: now,
          authError: null,
        });

        // Start real-time sync for the user
        if (user.id) {
          get().startRealtimeSync(user.id, session.sessionId);
        }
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
            birthdate: userData.birthdate,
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

          // Start real-time sync
          get().startRealtimeSync(newUser.id, session.sessionId);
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

      updateUserProfile: async (updates: ProfileUpdateData) => {
        const currentUser = get().user;
        if (currentUser) {
          // Optimistically update the UI
          const optimisticUser = {
            ...currentUser,
            firstName: updates.firstName || currentUser.firstName,
            lastName: updates.lastName || currentUser.lastName,
            updatedAt: new Date(),
          };

          set({
            user: optimisticUser,
            isProfileUpdating: true,
          });

          // Queue the change for real-time sync
          get().addPendingChange(updates);
          realtimeService.queueProfileUpdate(updates);

          // Update local store
          set({
            user: optimisticUser,
          });
        }
      },

      setProfileStatus: (status: ProfileStatus) => {
        set({ profileStatus: status });
      },

      completeOnboarding: (formData: OnboardingFormData) => {
        // In a real app, this would call an API to create the user
        const newUser: UserProfile = {
          id: `user_${Date.now()}`,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          birthdate: formData.birthdate,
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
        // Stop real-time sync
        get().stopRealtimeSync();

        // Call auth service logout with access token if available
        const currentSession = get().session;
        if (currentSession?.sessionId) {
          try {
            await authService.logout(currentSession.sessionId);
          } catch (error) {
            console.warn(
              '⚠️ Auth service logout failed, but continuing with local cleanup:',
              error
            );
          }
        }

        set({
          user: null,
          isAuthenticated: false,
          isOnboardingComplete: false,
          profileStatus: null,
          isProfileLoading: false,
          isProfileUpdating: false,
          connectionStatus: null,
          lastSyncTime: null,
          pendingProfileChanges: [],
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

      setProfileLoading: (loading: boolean) => {
        set({ isProfileLoading: loading });
      },

      setProfileUpdating: (updating: boolean) => {
        set({ isProfileUpdating: updating });
      },

      // Real-time actions
      setConnectionStatus: (status: ConnectionStatus) => {
        set({ connectionStatus: status });
      },

      addPendingChange: (change: ProfileUpdateData) => {
        set(state => ({
          pendingProfileChanges: [...state.pendingProfileChanges, change],
        }));
      },

      clearPendingChanges: () => {
        set({ pendingProfileChanges: [] });
        realtimeService.clearPendingChanges();
      },

      setLastSyncTime: (time: Date) => {
        set({ lastSyncTime: time });
      },

      startRealtimeSync: (userId: string, token: string) => {
        realtimeService.startSync(userId, token);

        // Set up listener for real-time updates
        realtimeService.addListener('user-store', update => {
          if (update.type === 'profile_sync') {
            // Update user profile from server
            const profileData = update.data.profile;
            const currentUser = get().user;
            if (currentUser && profileData.id === currentUser.id) {
              set({
                user: {
                  ...currentUser,
                  firstName: profileData.first_name,
                  lastName: profileData.last_name,
                  birthdate: profileData.birthdate,
                  updatedAt: new Date(profileData.updated_at),
                },
                lastSyncTime: update.data.timestamp,
              });
            }
          } else if (update.type === 'connection_status') {
            set({ connectionStatus: update.data.status });
          }
        });
      },

      stopRealtimeSync: () => {
        realtimeService.stopSync();
        realtimeService.removeListener('user-store');
      },

      // Cleanup method for app shutdown
      destroy: () => {
        realtimeService.destroy();
      },

      // Session validation on initialization
      validateStoredSession: () => {
        const state = get();
        const session = state.session;

        if (session) {
          const now = new Date();
          const isExpired = now > session.expiresAt;

          if (isExpired) {
            console.log('Stored session is expired, clearing...');
            set({
              user: null,
              isAuthenticated: false,
              isOnboardingComplete: false,
              session: null,
              isSessionValid: false,
              lastActivity: null,
              authError: null,
            });
          } else {
            console.log('Stored session is valid');
            set({ isSessionValid: true });
          }
        }
      },

      // Debug function to clear all stored data
      clearAllData: () => {
        console.log('🧹 Clearing all stored data...');
        set({
          user: null,
          isAuthenticated: false,
          isOnboardingComplete: false,
          profileStatus: null,
          isProfileLoading: false,
          isProfileUpdating: false,
          connectionStatus: null,
          lastSyncTime: null,
          pendingProfileChanges: [],
          session: null,
          isSessionValid: false,
          lastActivity: null,
          isLoading: false,
          isUpdating: false,
          isAuthenticating: false,
          authError: null,
        });
      },
    }),
    {
      name: 'user-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isOnboardingComplete: state.isOnboardingComplete,
        profileStatus: state.profileStatus,
        session: state.session,
        lastActivity: state.lastActivity,
        connectionStatus: state.connectionStatus,
        lastSyncTime: state.lastSyncTime,
        pendingProfileChanges: state.pendingProfileChanges,
      }),
    }
  )
);
