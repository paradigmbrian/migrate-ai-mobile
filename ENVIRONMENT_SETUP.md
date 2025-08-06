# Environment Variables Setup Guide

This guide explains how to configure environment variables for the MigrateAI mobile app.

## Overview

The mobile app uses environment variables to configure:

- Google OAuth credentials
- AWS Cognito settings
- API endpoints

## Step 1: Copy Environment Template

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file with your actual values

## Step 2: Configure Environment Variables

### Google OAuth Configuration

1. **Get Google Web Client ID**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Navigate to **APIs & Services** → **Credentials**
   - Find your **Web Application** OAuth 2.0 Client ID
   - Copy the Client ID (format: `xxx.apps.googleusercontent.com`)

2. **Update `.env` file**:
   ```bash
   GOOGLE_WEB_CLIENT_ID=your-google-web-client-id.apps.googleusercontent.com
   ```

### AWS Cognito Configuration

1. **Get Cognito User Pool ID**:
   - Go to [AWS Cognito Console](https://console.aws.amazon.com/cognito/)
   - Select your User Pool
   - Copy the **User Pool ID** (format: `us-east-1_xxxxxxxxx`)

2. **Get Cognito App Client ID**:
   - In the same User Pool, go to **App clients**
   - Select your app client
   - Copy the **App client ID**

3. **Update `.env` file**:
   ```bash
   COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
   COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

### API Configuration

1. **Set API Base URL**:

   ```bash
   # For local development
   API_BASE_URL=http://192.168.86.250:8000/api/v1

   # For production
   API_BASE_URL=https://your-api-domain.com/api/v1
   ```

## Step 3: Complete .env File

Your `.env` file should look like this:

```bash
# Google OAuth Configuration
GOOGLE_WEB_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com

# AWS Cognito Configuration
COGNITO_USER_POOL_ID=us-east-1_WwRcEUTPK
COGNITO_CLIENT_ID=6ua29lb1du929vuaqllsk2b5tp

# API Configuration
API_BASE_URL=http://192.168.86.250:8000/api/v1

# Environment
NODE_ENV=development
```

## Step 4: Verify Configuration

1. **Start the development server**:

   ```bash
   npm start
   ```

2. **Check for warnings**:
   - Look for environment variable validation warnings in the console
   - Ensure all required variables are set

3. **Test Google Sign-In**:
   - Try the Google Sign-In button in the app
   - Verify the OAuth flow works correctly

## Environment Variable Reference

| Variable               | Description                | Required | Example                                                 |
| ---------------------- | -------------------------- | -------- | ------------------------------------------------------- |
| `GOOGLE_WEB_CLIENT_ID` | Google OAuth Web Client ID | ✅       | `123456789-abcdefghijklmnop.apps.googleusercontent.com` |
| `COGNITO_USER_POOL_ID` | AWS Cognito User Pool ID   | ✅       | `us-east-1_WwRcEUTPK`                                   |
| `COGNITO_CLIENT_ID`    | AWS Cognito App Client ID  | ✅       | `6ua29lb1du929vuaqllsk2b5tp`                            |
| `API_BASE_URL`         | Backend API base URL       | ✅       | `http://192.168.86.250:8000/api/v1`                     |
| `NODE_ENV`             | Environment mode           | ❌       | `development`                                           |

## Security Notes

1. **Never commit `.env` files** to version control
2. **Use different credentials** for development and production
3. **Keep credentials secure** and don't share them publicly
4. **Rotate credentials** regularly for security

## Troubleshooting

### "Missing environment variables" warning

If you see warnings about missing environment variables:

1. **Check `.env` file exists** in the project root
2. **Verify variable names** match exactly (case-sensitive)
3. **Restart the development server** after making changes
4. **Clear Metro cache**: `npx expo start --clear`

### Google Sign-In not working

1. **Verify Google Client ID** is correct
2. **Check Google Cloud Console** OAuth configuration
3. **Ensure redirect URIs** are properly configured
4. **Test on a physical device** (Google Sign-In may not work in simulator)

### Cognito authentication failing

1. **Verify Cognito credentials** are correct
2. **Check AWS region** matches your Cognito User Pool
3. **Ensure Google identity provider** is enabled in Cognito
4. **Verify app client** is properly configured

## Production Deployment

For production deployment:

1. **Update environment variables** for production
2. **Use HTTPS URLs** for API endpoints
3. **Configure production Google OAuth** credentials
4. **Set `NODE_ENV=production`**
5. **Test thoroughly** before deploying

## Support

If you encounter issues:

1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Test with the example values first
4. Consult the AWS Cognito and Google OAuth documentation
