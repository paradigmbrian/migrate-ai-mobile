import {
  API_BASE_URL,
  COGNITO_CLIENT_ID,
  COGNITO_USER_POOL_ID,
  NODE_ENV,
} from '@env';

// Environment variables interface
interface Environment {
  // AWS Cognito
  COGNITO_USER_POOL_ID: string;
  COGNITO_CLIENT_ID: string;

  // API Configuration
  API_BASE_URL: string;

  // Environment
  NODE_ENV: 'development' | 'production' | 'test';
}

// Export environment configuration directly from @env
export const env: Environment = {
  COGNITO_USER_POOL_ID,
  COGNITO_CLIENT_ID,
  API_BASE_URL,
  NODE_ENV: NODE_ENV as Environment['NODE_ENV'],
};

console.log('🔧 Environment configuration loaded from .env:', {
  COGNITO_USER_POOL_ID: env.COGNITO_USER_POOL_ID ? '✅ Loaded' : '❌ Missing',
  COGNITO_CLIENT_ID: env.COGNITO_CLIENT_ID ? '✅ Loaded' : '❌ Missing',
  API_BASE_URL: env.API_BASE_URL ? '✅ Loaded' : '❌ Missing',
  NODE_ENV: env.NODE_ENV,
});

export default env;
