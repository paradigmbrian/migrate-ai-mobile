import { env } from '../config/env';
import { AuthError, SessionData } from '../stores/userStore';
import { MaritalStatus, UserProfile } from '../types';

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

// Registration data interface
export interface RegistrationData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  birthdate?: string;
  maritalStatus?: MaritalStatus;
  profession?: string;
  dependents?: number;
  originCountry?: {
    code: string;
    name: string;
    flag: string;
    region: string;
  };
  destinationCountry?: {
    code: string;
    name: string;
    flag: string;
    region: string;
  };
  reasonForMoving?: string;
}

class AuthService {
  private static instance: AuthService;
  private sessionTimeout = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  private baseUrl = env.API_BASE_URL;

  private constructor() {
    // No configuration needed
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /**
   * Sign in with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      console.log('🔵 AuthService.login called');

      const response = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        birthdate: data.user.birthdate,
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
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.session.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + data.session.expires_in * 1000),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      console.error('💥 AuthService.login error:', error);
      return {
        user: {} as UserProfile,
        session: {} as SessionData,
        success: false,
        error: {
          code: 'LOGIN_FAILED',
          message: error instanceof Error ? error.message : 'Login failed',
        },
      };
    }
  }

  /**
   * Create a new user account
   */
  async createAccount(userData: RegistrationData): Promise<AuthResult> {
    try {
      console.log('🔵 AuthService.createAccount called');

      const response = await fetch(`${this.baseUrl}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userData.email,
          password: userData.password,
          first_name: userData.firstName,
          last_name: userData.lastName,
          birthdate: userData.birthdate,
          marital_status: userData.maritalStatus,
          profession: userData.profession,
          dependents: userData.dependents,
          origin_country: userData.originCountry,
          destination_country: userData.destinationCountry,
          reason_for_moving: userData.reasonForMoving,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Registration failed');
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        birthdate: data.user.birthdate,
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
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.session.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + data.session.expires_in * 1000),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      console.error('💥 AuthService.createAccount error:', error);
      return {
        user: {} as UserProfile,
        session: {} as SessionData,
        success: false,
        error: {
          code: 'REGISTRATION_FAILED',
          message:
            error instanceof Error ? error.message : 'Registration failed',
        },
      };
    }
  }

  /**
   * Demo login for testing purposes
   */
  async demoLogin(): Promise<AuthResult> {
    try {
      console.log('🔵 AuthService.demoLogin called');

      const response = await fetch(`${this.baseUrl}/auth/demo-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Demo login failed');
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        birthdate: data.user.birthdate,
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
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.session.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + data.session.expires_in * 1000),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      console.error('💥 AuthService.demoLogin error:', error);
      return {
        user: {} as UserProfile,
        session: {} as SessionData,
        success: false,
        error: {
          code: 'DEMO_LOGIN_FAILED',
          message: error instanceof Error ? error.message : 'Demo login failed',
        },
      };
    }
  }

  /**
   * Logout the current user
   */
  async logout(accessToken?: string): Promise<void> {
    try {
      console.log('🔵 AuthService.logout called');

      // Call backend logout endpoint if we have an access token
      if (accessToken) {
        const response = await fetch(`${this.baseUrl}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            access_token: accessToken,
          }),
        });

        if (response.ok) {
          console.log('✅ Backend logout successful');
        } else {
          console.warn(
            '⚠️ Backend logout failed, but continuing with local cleanup'
          );
        }
      }

      // Clear local session data
      // This will be handled by the user store when we call clearUserAndSession

      console.log('✅ Logout completed');
    } catch (error) {
      console.error('💥 AuthService.logout error:', error);
      // Even if logout fails, we should still clear local session
    }
  }

  /**
   * Validate if a session is still valid
   */
  async validateSession(_session: SessionData): Promise<boolean> {
    try {
      // For now, just check if session hasn't expired
      const now = new Date();
      return _session.expiresAt > now && _session.isActive;
    } catch (error) {
      console.error('💥 AuthService.validateSession error:', error);
      return false;
    }
  }

  /**
   * Get current user information
   */
  async getCurrentUser(): Promise<UserProfile | null> {
    try {
      // This would typically call a backend endpoint to get current user
      // For now, return null as we don't have this implemented
      return null;
    } catch (error) {
      console.error('💥 AuthService.getCurrentUser error:', error);
      return null;
    }
  }

  /**
   * Simulate API call delay
   */
  private async simulateApiCall(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 1000));
  }
}

export default AuthService.getInstance();
