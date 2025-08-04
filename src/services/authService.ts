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
  private baseUrl = 'http://192.168.86.250:8000/api/v1';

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
        sessionId: data.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + this.sessionTimeout),
        isActive: true,
      };

      console.log('🔑 Login successful, token stored:', {
        tokenLength: data.access_token?.length,
        tokenStart: data.access_token?.substring(0, 20) + '...',
        sessionId: session.sessionId?.substring(0, 20) + '...',
      });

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
    console.log('🔵 authService.createAccount called');
    console.log('📤 User data to send:', userData);

    try {
      // Transform camelCase to snake_case for backend
      const backendData = {
        first_name: userData.firstName,
        last_name: userData.lastName,
        birthdate: userData.birthdate,
        marital_status: userData.maritalStatus,
        profession: userData.profession,
        dependents: userData.dependents,
        email: userData.email,
        password: userData.password,
        origin_country_code: userData.originCountry?.code || '',
        destination_country_code: userData.destinationCountry?.code || '',
        reason_for_moving: userData.reasonForMoving || '',
      };

      console.log('🔄 Transformed data for backend:', backendData);
      console.log('🌐 Making request to:', `${this.baseUrl}/auth/register`);

      const response = await fetch(`${this.baseUrl}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
      });

      console.log('📥 Response status:', response.status);
      console.log('📥 Response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('❌ Response not ok, error text:', errorText);

        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch (e) {
          errorData = { detail: errorText };
        }

        console.log('❌ Parsed error data:', errorData);

        const authError: AuthError = {
          code: 'REGISTRATION_FAILED',
          message: errorData.detail || `HTTP error! status: ${response.status}`,
          details: {
            status: response.status,
            statusText: response.statusText,
            errorData,
          },
        };

        return {
          user: {} as UserProfile,
          session: {} as SessionData,
          success: false,
          error: authError,
        };
      }

      const data = await response.json();
      console.log('✅ Response data:', data);

      // Transform backend response to our format
      const user: UserProfile = {
        id: data.user.id,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        email: data.user.email,
        birthdate: data.user.birthdate,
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

      console.log('🔄 Transformed user data:', user);

      const session: SessionData = {
        sessionId: data.access_token,
        createdAt: new Date(),
        lastActivity: new Date(),
        expiresAt: new Date(Date.now() + this.sessionTimeout),
        isActive: true,
      };

      console.log('✅ Account creation successful, returning result');

      return {
        user,
        session,
        success: true,
      };
    } catch (error) {
      console.error('💥 authService.createAccount error:', error);
      console.error('💥 Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : 'No stack trace',
        error: error,
      });

      const authError: AuthError = {
        code: 'REGISTRATION_FAILED',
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
        birthdate: data.user.birthdate,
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
