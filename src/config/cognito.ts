import { Amplify } from 'aws-amplify';

// AWS Cognito Configuration
const cognitoConfig = {
  Auth: {
    Cognito: {
      userPoolId: 'us-east-1_WwRcEUTPK', // Your Cognito User Pool ID
      userPoolClientId: '6ua29lb1du929vuaqllsk2b5tp', // Your Cognito App Client ID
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
