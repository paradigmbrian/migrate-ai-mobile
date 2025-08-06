declare module '@env' {
  export const COGNITO_USER_POOL_ID: string;
  export const COGNITO_CLIENT_ID: string;
  export const API_BASE_URL: string;
  export const NODE_ENV: 'development' | 'production' | 'test';
}
