import { Amplify } from 'aws-amplify';
import { env } from './env';

// AWS Cognito Configuration using environment variables
const cognitoConfig = {
  Auth: {
    Cognito: {
      userPoolId: env.COGNITO_USER_POOL_ID,
      userPoolClientId: env.COGNITO_CLIENT_ID,
      region: 'us-east-1', // AWS region
      mandatorySignIn: true,
      authenticationFlowType: 'USER_PASSWORD_AUTH',
    },
  },
};

// Configure Amplify
export const configureAmplify = () => {
  Amplify.configure(cognitoConfig);
};

// Export configuration for reference
export default cognitoConfig;
