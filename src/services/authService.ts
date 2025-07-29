import { UserProfile, MaritalStatus } from '../types';
import { AuthError, SessionData } from '../stores/userStore';

// Authentication credentials interface
export interface LoginCredentials {
  email: string;
  password: string;
}

// Authentication result interface
export interface AuthResult {
  user: UserProfile;
  session: SessionData;
  success: boolean;
  error?: AuthError;
}

// Profile update interface
export interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  age?: number;
  maritalStatus?: MaritalStatus;
  profession?: string;
  dependents?: number;
}

class AuthService {
  private static instance: AuthService;
  private sessionTimeout: number = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /**
   * Login with credentials (currently creates demo user)
   */
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      // For demo purposes, create a user based on credentials
      const now = new Date();
      const user: UserProfile = {
        id: `user_${Date.now()}`,
        firstName: 'Demo',
        lastName: 'User',
        email: credentials.email,
        age: 30,
        maritalStatus: 'single',
        profession: 'Software Engineer',
        dependents: 0,
        originCountry: {
          code: '',
          name: '',
          flag: '',
          region: '',
        },
        destinationCountry: {
          code: '',
          name: '',
          flag: '',
          region: '',
        },
        reasonForMoving: '',
        createdAt: now,
        updatedAt: now,
      };

      const session: SessionData = {
        sessionId: `session_${Date.now()}`,
        createdAt: now,
        lastActivity: now,
        expiresAt: new Date(now.getTime() + this.sessionTimeout),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      const authError: AuthError = {
        code: 'LOGIN_FAILED',
        message: 'Login failed. Please check your credentials.',
        details: {
          error: error instanceof Error ? error.message : 'Unknown error',
        },
      };

      return {
        user: {} as UserProfile,
        session: {} as SessionData,
        success: false,
        error: authError,
      };
    }
  }

  /**
   * Create a new user account
   */
  async createAccount(userData: Partial<UserProfile>): Promise<AuthResult> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      const now = new Date();
      const user: UserProfile = {
        id: `user_${Date.now()}`,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || '',
        age: userData.age,
        maritalStatus: userData.maritalStatus,
        profession: userData.profession,
        dependents: userData.dependents,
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
        createdAt: now,
        updatedAt: now,
      };

      const session: SessionData = {
        sessionId: `session_${Date.now()}`,
        createdAt: now,
        lastActivity: now,
        expiresAt: new Date(now.getTime() + this.sessionTimeout),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      const authError: AuthError = {
        code: 'ACCOUNT_CREATION_FAILED',
        message: 'Failed to create account. Please try again.',
        details: {
          error: error instanceof Error ? error.message : 'Unknown error',
        },
      };

      return {
        user: {} as UserProfile,
        session: {} as SessionData,
        success: false,
        error: authError,
      };
    }
  }

  /**
   * Logout user and clear session
   */
  async logout(): Promise<void> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      // In a real app, this would call the logout endpoint
      // and invalidate the session on the server
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, we should still clear local session
    }
  }

  /**
   * Refresh the current session
   */
  async refreshToken(): Promise<string> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      // In a real app, this would call the refresh token endpoint
      return `refreshed_token_${Date.now()}`;
    } catch (error) {
      throw new Error('Failed to refresh token');
    }
  }

  /**
   * Validate if the current session is still valid
   */
  async validateSession(session: SessionData): Promise<boolean> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      if (!session || !session.isActive) {
        return false;
      }

      const now = new Date();
      const isExpired = now > session.expiresAt;
      const isInactive =
        now.getTime() - session.lastActivity.getTime() > this.sessionTimeout;

      return !isExpired && !isInactive;
    } catch (error) {
      console.error('Session validation error:', error);
      return false;
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(
    userId: string,
    updates: ProfileUpdateData
  ): Promise<UserProfile> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      // In a real app, this would call the API to update the user profile
      // For now, we'll return a mock updated user
      const updatedUser: UserProfile = {
        id: userId,
        firstName: updates.firstName || 'Demo',
        lastName: updates.lastName || 'User',
        email: 'demo@example.com',
        age: updates.age || 30,
        maritalStatus: updates.maritalStatus || 'single',
        profession: updates.profession || 'Software Engineer',
        dependents: updates.dependents || 0,
        originCountry: {
          code: '',
          name: '',
          flag: '',
          region: '',
        },
        destinationCountry: {
          code: '',
          name: '',
          flag: '',
          region: '',
        },
        reasonForMoving: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      return updatedUser;
    } catch (error) {
      throw new Error('Failed to update profile');
    }
  }

  /**
   * Check if user exists in local storage
   */
  async checkExistingUser(): Promise<UserProfile | null> {
    try {
      // Simulate API call delay
      await this.simulateApiCall();

      // In a real app, this would check the server for existing user
      // For now, we'll return null to simulate no existing user
      return null;
    } catch (error) {
      console.error('Check existing user error:', error);
      return null;
    }
  }

  /**
   * Handle authentication errors
   */
  handleAuthError(error: unknown): AuthError {
    if (error instanceof Error) {
      // Handle specific error types
      if (error.message.includes('network')) {
        return {
          code: 'NETWORK_ERROR',
          message: 'Network error. Please check your connection.',
          details: { originalError: error.message },
        };
      }

      if (error.message.includes('timeout')) {
        return {
          code: 'TIMEOUT_ERROR',
          message: 'Request timeout. Please try again.',
          details: { originalError: error.message },
        };
      }

      return {
        code: 'UNKNOWN_ERROR',
        message: 'An unexpected error occurred.',
        details: { originalError: error.message },
      };
    }

    return {
      code: 'UNKNOWN_ERROR',
      message: 'An unexpected error occurred.',
      details: { error },
    };
  }

  /**
   * Simulate API call delay for demo purposes
   */
  private async simulateApiCall(delay: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  /**
   * Set session timeout duration
   */
  setSessionTimeout(timeout: number): void {
    this.sessionTimeout = timeout;
  }

  /**
   * Get current session timeout
   */
  getSessionTimeout(): number {
    return this.sessionTimeout;
  }
}

export default AuthService.getInstance();
