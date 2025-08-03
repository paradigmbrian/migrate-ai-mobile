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
  age?: number;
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
  private baseUrl = 'http://localhost:8000/api/v1';

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /**
   * Login with credentials using backend API
   */
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        age: data.user.age || 30,
        maritalStatus: (data.user.marital_status as MaritalStatus) || 'single',
        profession: data.user.profession || 'Software Engineer',
        dependents: data.user.dependents || 0,
        originCountry: {
          code: data.user.origin_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        destinationCountry: {
          code: data.user.destination_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        reasonForMoving: data.user.reason_for_moving || '',
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + this.sessionTimeout),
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
   * Create a new user account using backend API
   */
  async createAccount(userData: RegistrationData): Promise<AuthResult> {
    try {
      // Transform camelCase to snake_case for backend
      const backendData = {
        email: userData.email,
        password: userData.password,
        first_name: userData.firstName,
        last_name: userData.lastName,
        age: userData.age,
        marital_status: userData.maritalStatus,
        profession: userData.profession,
        dependents: userData.dependents,
        origin_country_code: userData.originCountry?.code,
        destination_country_code: userData.destinationCountry?.code,
        reason_for_moving: userData.reasonForMoving,
      };

      const response = await fetch(`${this.baseUrl}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        age: data.user.age || 30,
        maritalStatus: (data.user.marital_status as MaritalStatus) || 'single',
        profession: data.user.profession || 'Software Engineer',
        dependents: data.user.dependents || 0,
        originCountry: {
          code: data.user.origin_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        destinationCountry: {
          code: data.user.destination_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        reasonForMoving: data.user.reason_for_moving || '',
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + this.sessionTimeout),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      const authError: AuthError = {
        code: 'REGISTRATION_FAILED',
        message: 'Registration failed. Please try again.',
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
   * Demo login using the backend demo endpoint
   */
  async demoLogin(): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/demo-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        age: data.user.age || 30,
        maritalStatus: (data.user.marital_status as MaritalStatus) || 'single',
        profession: data.user.profession || 'Software Engineer',
        dependents: data.user.dependents || 0,
        originCountry: {
          code: data.user.origin_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        destinationCountry: {
          code: data.user.destination_country_code || '',
          name: '',
          flag: '',
          region: '',
        },
        reasonForMoving: data.user.reason_for_moving || '',
        createdAt: new Date(data.user.created_at),
        updatedAt: new Date(data.user.updated_at),
      };

      const session: SessionData = {
        sessionId: data.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + this.sessionTimeout),
        isActive: true,
      };

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      const authError: AuthError = {
        code: 'DEMO_LOGIN_FAILED',
        message: 'Demo login failed. Please try again.',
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
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      // In a real app, this would call the logout endpoint
      // For now, we just clear the local session
      console.log('User logged out');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  /**
   * Validate session
   */
  async validateSession(_session: SessionData): Promise<boolean> {
    try {
      // For now, just check if session is not expired
      const now = new Date();
      return _session.isActive && now < _session.expiresAt;
    } catch (error) {
      console.error('Session validation error:', error);
      return false;
    }
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<UserProfile | null> {
    try {
      // This would typically validate the token with the backend
      // For now, return null as we don't have a stored user
      return null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  /**
   * Simulate API call delay (for demo purposes)
   */
  private async simulateApiCall(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 1000));
  }
}

export default AuthService.getInstance();
