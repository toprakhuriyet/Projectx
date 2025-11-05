/**
 * SDK Configuration and Initialization
 *
 * This file contains all SDK configurations and initialization logic
 *
 * Required API Keys (Replace with your own):
 * - ADAPTY_PUBLIC_KEY: From Adapty Dashboard
 * - REVENUECAT_IOS_KEY: From RevenueCat Dashboard
 * - REVENUECAT_ANDROID_KEY: From RevenueCat Dashboard
 * - ADJUST_APP_TOKEN: From Adjust Dashboard
 * - FACEBOOK_APP_ID: From Facebook Developer Console
 * - TIKTOK_APP_ID: From TikTok For Business
 * - Firebase config: From Firebase Console (google-services.json & GoogleService-Info.plist)
 */

import { Platform } from 'react-native';

export const SDKConfig = {
  // Adapty Configuration
  adapty: {
    publicKey: 'YOUR_ADAPTY_PUBLIC_KEY', // Replace with your key
    observerMode: false, // Set to true if using RevenueCat simultaneously
    logLevel: __DEV__ ? 'verbose' : 'error',
  },

  // RevenueCat Configuration
  // Note: Use either Adapty OR RevenueCat, not both
  revenueCat: {
    iosApiKey: 'YOUR_REVENUECAT_IOS_API_KEY', // Replace with your iOS key
    androidApiKey: 'YOUR_REVENUECAT_ANDROID_API_KEY', // Replace with your Android key
    enabled: false, // Set to true to use RevenueCat instead of Adapty
  },

  // Adjust Configuration
  adjust: {
    appToken: 'YOUR_ADJUST_APP_TOKEN', // Replace with your token
    environment: __DEV__ ? 'sandbox' : 'production',
    logLevel: __DEV__ ? 'verbose' : 'error',
    // Event tokens (create these in Adjust Dashboard)
    events: {
      purchase: 'YOUR_PURCHASE_EVENT_TOKEN',
      subscription: 'YOUR_SUBSCRIPTION_EVENT_TOKEN',
      trial: 'YOUR_TRIAL_EVENT_TOKEN',
      registration: 'YOUR_REGISTRATION_EVENT_TOKEN',
    },
  },

  // Facebook SDK Configuration
  facebook: {
    appId: 'YOUR_FACEBOOK_APP_ID', // Replace with your App ID
    appName: 'AI Creator Hub',
    clientToken: 'YOUR_FACEBOOK_CLIENT_TOKEN', // Replace with your Client Token
    autoLogAppEvents: true,
    enableAdvertiserTracking: true, // iOS 14+ ATT
  },

  // TikTok SDK Configuration
  tiktok: {
    appId: 'YOUR_TIKTOK_APP_ID', // Replace with your App ID
    enabled: true,
  },

  // Firebase Configuration
  // Note: Also add google-services.json (Android) and GoogleService-Info.plist (iOS)
  firebase: {
    enabled: true,
    crashlyticsEnabled: true,
    analyticsEnabled: true,
  },

  // Feature Flags
  features: {
    enablePaywall: true,
    enableAnalytics: true,
    enableAttribution: true,
    enableCrashReporting: true,
  },

  // App Configuration
  app: {
    version: '1.0.0',
    buildNumber: '1',
    environment: __DEV__ ? 'development' : 'production',
  },
};

/**
 * Get platform-specific RevenueCat API key
 */
export const getRevenueCatApiKey = () => {
  return Platform.OS === 'ios'
    ? SDKConfig.revenueCat.iosApiKey
    : SDKConfig.revenueCat.androidApiKey;
};

/**
 * Check if SDK should be initialized
 */
export const shouldInitializeSDK = (sdkName) => {
  switch (sdkName) {
    case 'adapty':
      return !SDKConfig.revenueCat.enabled;
    case 'revenueCat':
      return SDKConfig.revenueCat.enabled;
    case 'firebase':
      return SDKConfig.firebase.enabled;
    case 'facebook':
      return !!SDKConfig.facebook.appId && SDKConfig.facebook.appId !== 'YOUR_FACEBOOK_APP_ID';
    case 'tiktok':
      return SDKConfig.tiktok.enabled && !!SDKConfig.tiktok.appId && SDKConfig.tiktok.appId !== 'YOUR_TIKTOK_APP_ID';
    case 'adjust':
      return !!SDKConfig.adjust.appToken && SDKConfig.adjust.appToken !== 'YOUR_ADJUST_APP_TOKEN';
    default:
      return false;
  }
};

/**
 * Validate SDK configuration
 */
export const validateSDKConfig = () => {
  const warnings = [];

  // Check Adapty
  if (SDKConfig.adapty.publicKey === 'YOUR_ADAPTY_PUBLIC_KEY' && !SDKConfig.revenueCat.enabled) {
    warnings.push('⚠️ Adapty public key not configured');
  }

  // Check RevenueCat
  if (SDKConfig.revenueCat.enabled) {
    if (SDKConfig.revenueCat.iosApiKey === 'YOUR_REVENUECAT_IOS_API_KEY') {
      warnings.push('⚠️ RevenueCat iOS API key not configured');
    }
    if (SDKConfig.revenueCat.androidApiKey === 'YOUR_REVENUECAT_ANDROID_API_KEY') {
      warnings.push('⚠️ RevenueCat Android API key not configured');
    }
  }

  // Check Adjust
  if (SDKConfig.adjust.appToken === 'YOUR_ADJUST_APP_TOKEN') {
    warnings.push('⚠️ Adjust app token not configured');
  }

  // Check Facebook
  if (SDKConfig.facebook.appId === 'YOUR_FACEBOOK_APP_ID') {
    warnings.push('⚠️ Facebook App ID not configured');
  }

  // Check TikTok
  if (SDKConfig.tiktok.enabled && SDKConfig.tiktok.appId === 'YOUR_TIKTOK_APP_ID') {
    warnings.push('⚠️ TikTok App ID not configured');
  }

  if (warnings.length > 0 && __DEV__) {
    console.warn('SDK Configuration Warnings:');
    warnings.forEach(warning => console.warn(warning));
    console.warn('Please update src/config/SDKConfig.js with your API keys');
  }

  return warnings.length === 0;
};

export default SDKConfig;
