/**
 * SDK Initializer
 *
 * This service handles the initialization of all SDKs in the correct order
 */

import SDKConfig, { shouldInitializeSDK } from '../config/SDKConfig';
import AnalyticsService from './AnalyticsService';
import AdaptyService from './AdaptyService';
import RevenueCatService from './RevenueCatService';
import { Settings } from 'react-native-fbsdk-next';

class SDKInitializer {
  constructor() {
    this.initialized = false;
    this.initializationPromise = null;
  }

  /**
   * Initialize all SDKs
   * Call this once when the app starts
   */
  async initialize() {
    // Prevent multiple initializations
    if (this.initialized) {
      console.log('SDKs already initialized');
      return true;
    }

    // If initialization is in progress, return the existing promise
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    console.log('🚀 Initializing SDKs...');

    this.initializationPromise = this._performInitialization();

    try {
      await this.initializationPromise;
      this.initialized = true;
      console.log('✅ All SDKs initialized successfully');
      return true;
    } catch (error) {
      console.error('❌ SDK initialization failed:', error);
      return false;
    } finally {
      this.initializationPromise = null;
    }
  }

  /**
   * Perform actual initialization
   */
  async _performInitialization() {
    const initPromises = [];

    // 1. Initialize Facebook SDK (must be first)
    if (shouldInitializeSDK('facebook')) {
      initPromises.push(this._initializeFacebook());
    }

    // 2. Initialize Firebase/Analytics
    if (shouldInitializeSDK('firebase')) {
      initPromises.push(this._initializeAnalytics());
    }

    // Wait for critical SDKs
    await Promise.all(initPromises);

    // 3. Initialize subscription management (Adapty OR RevenueCat)
    if (shouldInitializeSDK('adapty')) {
      await this._initializeAdapty();
    } else if (shouldInitializeSDK('revenueCat')) {
      await this._initializeRevenueCat();
    }

    // 4. Initialize attribution (optional, can fail gracefully)
    this._initializeAttribution().catch(error => {
      console.warn('Attribution initialization failed:', error);
    });
  }

  /**
   * Initialize Facebook SDK
   */
  async _initializeFacebook() {
    try {
      console.log('Initializing Facebook SDK...');

      Settings.setAppID(SDKConfig.facebook.appId);
      Settings.setAppName(SDKConfig.facebook.appName);

      if (SDKConfig.facebook.clientToken) {
        Settings.setClientToken(SDKConfig.facebook.clientToken);
      }

      if (SDKConfig.facebook.autoLogAppEvents) {
        Settings.setAutoLogAppEventsEnabled(true);
      }

      if (SDKConfig.facebook.enableAdvertiserTracking) {
        Settings.setAdvertiserTrackingEnabled(true);
      }

      await Settings.initializeSDK();

      console.log('✅ Facebook SDK initialized');
    } catch (error) {
      console.error('Failed to initialize Facebook SDK:', error);
      throw error;
    }
  }

  /**
   * Initialize Analytics Service
   */
  async _initializeAnalytics() {
    try {
      console.log('Initializing Analytics...');

      await AnalyticsService.initialize();

      // Set initial app properties
      await AnalyticsService.setUserProperties({
        app_version: SDKConfig.app.version,
        app_build: SDKConfig.app.buildNumber,
        environment: SDKConfig.app.environment,
      });

      console.log('✅ Analytics initialized');
    } catch (error) {
      console.error('Failed to initialize Analytics:', error);
      throw error;
    }
  }

  /**
   * Initialize Adapty
   */
  async _initializeAdapty() {
    try {
      console.log('Initializing Adapty...');

      await AdaptyService.initialize(SDKConfig.adapty.publicKey);

      console.log('✅ Adapty initialized');
    } catch (error) {
      console.error('Failed to initialize Adapty:', error);
      throw error;
    }
  }

  /**
   * Initialize RevenueCat
   */
  async _initializeRevenueCat() {
    try {
      console.log('Initializing RevenueCat...');

      await RevenueCatService.initialize();

      console.log('✅ RevenueCat initialized');
    } catch (error) {
      console.error('Failed to initialize RevenueCat:', error);
      throw error;
    }
  }

  /**
   * Initialize Attribution (Adjust)
   */
  async _initializeAttribution() {
    if (!shouldInitializeSDK('adjust')) {
      return;
    }

    try {
      console.log('Initializing Adjust...');

      // Adjust is initialized in AnalyticsService
      // This is just a placeholder for additional attribution setup

      console.log('✅ Adjust initialized');
    } catch (error) {
      console.error('Failed to initialize Adjust:', error);
      // Don't throw, attribution is not critical
    }
  }

  /**
   * Handle user identification across all SDKs
   */
  async identifyUser(userId, userAttributes = {}) {
    try {
      console.log(`Identifying user: ${userId}`);

      const promises = [];

      // Analytics
      promises.push(AnalyticsService.setUserId(userId));

      // Adapty
      if (shouldInitializeSDK('adapty') && AdaptyService.isInitialized) {
        promises.push(AdaptyService.identify(userId));
        if (userAttributes) {
          promises.push(AdaptyService.updateUserAttributes(userAttributes));
        }
      }

      // RevenueCat
      if (shouldInitializeSDK('revenueCat') && RevenueCatService.isInitialized) {
        promises.push(RevenueCatService.identify(userId));
        if (userAttributes.email) {
          promises.push(RevenueCatService.setEmail(userAttributes.email));
        }
      }

      await Promise.all(promises);

      console.log('✅ User identified across all SDKs');
    } catch (error) {
      console.error('Failed to identify user:', error);
    }
  }

  /**
   * Handle user logout across all SDKs
   */
  async logoutUser() {
    try {
      console.log('Logging out user...');

      const promises = [];

      // Adapty
      if (shouldInitializeSDK('adapty') && AdaptyService.isInitialized) {
        promises.push(AdaptyService.logout());
      }

      // RevenueCat
      if (shouldInitializeSDK('revenueCat') && RevenueCatService.isInitialized) {
        promises.push(RevenueCatService.logout());
      }

      await Promise.all(promises);

      console.log('✅ User logged out from all SDKs');
    } catch (error) {
      console.error('Failed to logout user:', error);
    }
  }

  /**
   * Check initialization status
   */
  isInitialized() {
    return this.initialized;
  }

  /**
   * Get initialization status for specific SDK
   */
  getSDKStatus() {
    return {
      analytics: AnalyticsService.isInitialized,
      adapty: AdaptyService.isInitialized,
      revenueCat: RevenueCatService.isInitialized,
      overall: this.initialized,
    };
  }
}

// Export singleton instance
export default new SDKInitializer();
