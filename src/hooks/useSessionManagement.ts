import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useUserStore } from '../stores/userStore';
import authService from '../services/authService';

export const useSessionManagement = () => {
  const {
    session,
    isSessionValid,
    lastActivity,
    refreshSession,
    updateLastActivity,
    logout,
  } = useUserStore();

  const appState = useRef(AppState.currentState);
  const sessionCheckInterval = useRef<NodeJS.Timeout | null>(null);

  // Check session validity periodically
  useEffect(() => {
    const checkSession = async () => {
      if (session && isSessionValid) {
        const isValid = await authService.validateSession(session);
        if (!isValid) {
          console.log('Session expired, logging out user');
          await logout();
        } else {
          // Update last activity if session is still valid
          updateLastActivity();
        }
      }
    };

    // Check session every 5 minutes
    sessionCheckInterval.current = setInterval(checkSession, 5 * 60 * 1000);

    return () => {
      if (sessionCheckInterval.current) {
        clearInterval(sessionCheckInterval.current);
      }
    };
  }, [session, isSessionValid, logout, updateLastActivity]);

  // Handle app state changes (foreground/background)
  useEffect(() => {
    const handleAppStateChange = async (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App has come to the foreground
        console.log('App has come to the foreground');

        if (session && isSessionValid) {
          // Check if session is still valid when app comes to foreground
          const isValid = await authService.validateSession(session);
          if (!isValid) {
            console.log('Session expired while app was in background');
            await logout();
          } else {
            // Refresh session and update activity
            await refreshSession();
            updateLastActivity();
          }
        }
      } else if (
        appState.current === 'active' &&
        nextAppState.match(/inactive|background/)
      ) {
        // App is going to background
        console.log('App is going to background');

        if (session && isSessionValid) {
          // Update last activity before going to background
          updateLastActivity();
        }
      }

      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );

    return () => {
      subscription?.remove();
    };
  }, [session, isSessionValid, refreshSession, updateLastActivity, logout]);

  // Update activity on user interaction
  const updateActivity = () => {
    if (session && isSessionValid) {
      updateLastActivity();
    }
  };

  // Manual session refresh
  const refreshSessionManually = async () => {
    if (session && isSessionValid) {
      try {
        await refreshSession();
        console.log('Session refreshed successfully');
      } catch (error) {
        console.error('Failed to refresh session:', error);
        await logout();
      }
    }
  };

  // Get session info
  const getSessionInfo = () => {
    if (!session) return null;

    const now = new Date();
    const timeUntilExpiry = session.expiresAt.getTime() - now.getTime();
    const isExpired = timeUntilExpiry <= 0;
    const hoursUntilExpiry = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
    const minutesUntilExpiry = Math.floor(
      (timeUntilExpiry % (1000 * 60 * 60)) / (1000 * 60)
    );

    return {
      sessionId: session.sessionId,
      isActive: session.isActive && !isExpired,
      timeUntilExpiry,
      hoursUntilExpiry,
      minutesUntilExpiry,
      lastActivity: session.lastActivity,
      createdAt: session.createdAt,
      expiresAt: session.expiresAt,
    };
  };

  return {
    session,
    isSessionValid,
    lastActivity,
    updateActivity,
    refreshSessionManually,
    getSessionInfo,
  };
};
