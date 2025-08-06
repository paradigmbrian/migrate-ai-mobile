import { UserProfile } from '../types';

// Profile update interface
export interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  birthdate?: string;
  email?: string;
}

// Profile status interface
export interface ProfileStatus {
  completionPercentage: number;
  completedFields: string[];
  missingFields: string[];
  totalFields: number;
  isComplete: boolean;
  suggestions: string[];
}

// Profile response interface
export interface ProfileResponse {
  id: string;
  cognitoSub: string;
  email: string;
  firstName: string;
  lastName: string;
  birthdate?: string;
  onboardingComplete: boolean;
  lastLogin?: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

class ProfileService {
  private static instance: ProfileService;
  private baseUrl = 'http://192.168.86.250:8000/api/v1';

  private constructor() {}

  public static getInstance(): ProfileService {
    if (!ProfileService.instance) {
      ProfileService.instance = new ProfileService();
    }
    return ProfileService.instance;
  }

  /**
   * Get user profile from backend
   */
  async getUserProfile(token: string): Promise<ProfileResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/users/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(
    token: string,
    updates: ProfileUpdateData
  ): Promise<ProfileResponse> {
    try {
      // Transform camelCase to snake_case for backend
      const backendData = {
        first_name: updates.firstName,
        last_name: updates.lastName,
        birthdate: updates.birthdate,
      };

      const response = await fetch(`${this.baseUrl}/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.detail || `HTTP error! status: ${response.status}`
        );
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  /**
   * Get profile completion status
   */
  async getProfileStatus(token: string): Promise<ProfileStatus> {
    try {
      console.log('🔍 ProfileService.getProfileStatus called');
      console.log('🔑 Token (first 20 chars):', token.substring(0, 20) + '...');
      console.log(
        '🌐 Making request to:',
        `${this.baseUrl}/users/profile/status`
      );

      const response = await fetch(`${this.baseUrl}/users/profile/status`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      console.log('📥 Response status:', response.status);
      console.log('📥 Response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('❌ Response error text:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Profile status data:', data);

      return {
        completionPercentage: data.completion_percentage,
        completedFields: data.completed_fields,
        missingFields: data.missing_fields,
        totalFields: data.total_fields,
        isComplete: data.is_complete,
        suggestions: data.suggestions,
      };
    } catch (error) {
      console.error('❌ Error fetching profile status:', error);
      throw error;
    }
  }

  /**
   * Transform backend profile response to UserProfile format
   */
  transformProfileResponse(profile: ProfileResponse): UserProfile {
    return {
      id: profile.id,
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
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
      createdAt: new Date(profile.createdAt),
      updatedAt: new Date(profile.updatedAt),
    };
  }
}

export default ProfileService.getInstance();
