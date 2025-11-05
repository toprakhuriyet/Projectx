/**
 * Centralized Analytics Service
 *
 * This service handles all analytics tracking across multiple platforms:
 * - Firebase Analytics (Google)
 * - Facebook Analytics (Meta)
 * - TikTok Analytics
 * - Adjust Attribution
 *
 * Usage:
 * import AnalyticsService from './services/AnalyticsService';
 *
 * AnalyticsService.logEvent('button_clicked', { button_name: 'subscribe' });
 * AnalyticsService.setUserId('user123');
 * AnalyticsService.setUserProperty('subscription_status', 'premium');
 */

import analytics from '@react-native-firebase/analytics';
import { AppEventsLogger } from 'react-native-fbsdk-next';
import { Adjust, AdjustEvent } from 'react-native-adjust';

class AnalyticsService {
  constructor() {
    this.isInitialized = false;
    this.userId = null;
  }

  /**
   * Initialize all analytics services
   */
  async initialize() {
    try {
      console.log('Initializing Analytics Services...');

      // Firebase is auto-initialized
      await analytics().setAnalyticsCollectionEnabled(true);

      // Initialize Adjust
      const adjustConfig = new AdjustConfig(
        'YOUR_ADJUST_APP_TOKEN', // Replace with your Adjust app token
        AdjustConfig.EnvironmentProduction
      );
      adjustConfig.setLogLevel(AdjustConfig.LogLevelVerbose);
      Adjust.create(adjustConfig);

      this.isInitialized = true;
      console.log('Analytics Services initialized successfully');
    } catch (error) {
      console.error('Failed to initialize analytics:', error);
    }
  }

  /**
   * Log custom event to all platforms
   * @param {string} eventName - Name of the event
   * @param {object} params - Event parameters
   */
  async logEvent(eventName, params = {}) {
    if (!this.isInitialized) {
      console.warn('Analytics not initialized yet');
      return;
    }

    try {
      // Firebase Analytics
      await analytics().logEvent(eventName, params);

      // Facebook Analytics
      AppEventsLogger.logEvent(eventName, params);

      // TikTok Analytics (if available)
      // TikTokAnalytics.logEvent(eventName, params);

      console.log(`Event logged: ${eventName}`, params);
    } catch (error) {
      console.error('Failed to log event:', error);
    }
  }

  /**
   * Log screen view
   * @param {string} screenName - Name of the screen
   * @param {string} screenClass - Class of the screen
   */
  async logScreenView(screenName, screenClass) {
    try {
      await analytics().logScreenView({
        screen_name: screenName,
        screen_class: screenClass,
      });

      AppEventsLogger.logEvent('screen_view', {
        screen_name: screenName,
      });

      console.log(`Screen view logged: ${screenName}`);
    } catch (error) {
      console.error('Failed to log screen view:', error);
    }
  }

  /**
   * Set user ID across all platforms
   * @param {string} userId - User ID
   */
  async setUserId(userId) {
    try {
      this.userId = userId;
      await analytics().setUserId(userId);
      AppEventsLogger.setUserID(userId);
      console.log(`User ID set: ${userId}`);
    } catch (error) {
      console.error('Failed to set user ID:', error);
    }
  }

  /**
   * Set user properties
   * @param {object} properties - User properties object
   */
  async setUserProperties(properties) {
    try {
      for (const [key, value] of Object.entries(properties)) {
        await analytics().setUserProperty(key, value);
      }
      console.log('User properties set:', properties);
    } catch (error) {
      console.error('Failed to set user properties:', error);
    }
  }

  /**
   * Track purchase event
   * @param {string} productId - Product ID
   * @param {number} price - Price
   * @param {string} currency - Currency code
   * @param {object} additionalParams - Additional parameters
   */
  async logPurchase(productId, price, currency, additionalParams = {}) {
    try {
      // Firebase purchase event
      await analytics().logEvent('purchase', {
        transaction_id: Date.now().toString(),
        value: price,
        currency: currency,
        items: [{ item_id: productId, item_name: productId }],
        ...additionalParams,
      });

      // Facebook purchase event
      AppEventsLogger.logPurchase(price, currency, {
        product_id: productId,
        ...additionalParams,
      });

      // Adjust revenue tracking
      const adjustEvent = new AdjustEvent('YOUR_ADJUST_PURCHASE_TOKEN');
      adjustEvent.setRevenue(price, currency);
      Adjust.trackEvent(adjustEvent);

      console.log(`Purchase logged: ${productId} - ${price} ${currency}`);
    } catch (error) {
      console.error('Failed to log purchase:', error);
    }
  }

  /**
   * Track subscription event
   * @param {string} subscriptionId - Subscription ID
   * @param {number} price - Subscription price
   * @param {string} currency - Currency code
   * @param {string} period - Subscription period (monthly, yearly, etc.)
   */
  async logSubscription(subscriptionId, price, currency, period) {
    try {
      await this.logEvent('subscribe', {
        subscription_id: subscriptionId,
        price: price,
        currency: currency,
        period: period,
      });

      // Log as purchase too
      await this.logPurchase(subscriptionId, price, currency, {
        subscription_period: period,
      });

      console.log(`Subscription logged: ${subscriptionId}`);
    } catch (error) {
      console.error('Failed to log subscription:', error);
    }
  }

  /**
   * Track trial start
   * @param {string} subscriptionId - Subscription ID
   * @param {number} duration - Trial duration in days
   */
  async logTrialStart(subscriptionId, duration) {
    try {
      await this.logEvent('trial_start', {
        subscription_id: subscriptionId,
        trial_duration: duration,
      });
      console.log(`Trial start logged: ${subscriptionId}`);
    } catch (error) {
      console.error('Failed to log trial start:', error);
    }
  }

  /**
   * Track content creation events
   * @param {string} contentType - Type of content (video, image, etc.)
   * @param {string} feature - Feature used
   * @param {object} additionalParams - Additional parameters
   */
  async logContentCreated(contentType, feature, additionalParams = {}) {
    try {
      await this.logEvent('content_created', {
        content_type: contentType,
        feature: feature,
        ...additionalParams,
      });
      console.log(`Content created logged: ${contentType} - ${feature}`);
    } catch (error) {
      console.error('Failed to log content created:', error);
    }
  }

  /**
   * Track paywall views
   * @param {string} paywallId - Paywall ID
   * @param {string} source - Source screen
   */
  async logPaywallView(paywallId, source) {
    try {
      await this.logEvent('paywall_view', {
        paywall_id: paywallId,
        source: source,
      });
      console.log(`Paywall view logged: ${paywallId}`);
    } catch (error) {
      console.error('Failed to log paywall view:', error);
    }
  }

  /**
   * Track app open
   */
  async logAppOpen() {
    try {
      await this.logEvent('app_open');
      AppEventsLogger.logEvent('app_activated');
      console.log('App open logged');
    } catch (error) {
      console.error('Failed to log app open:', error);
    }
  }

  /**
   * Track registration/signup
   * @param {string} method - Registration method (email, google, apple, etc.)
   */
  async logSignUp(method) {
    try {
      await analytics().logSignUp({ method: method });
      AppEventsLogger.logEvent('registration_completed', { method: method });
      console.log(`Sign up logged: ${method}`);
    } catch (error) {
      console.error('Failed to log sign up:', error);
    }
  }

  /**
   * Track login
   * @param {string} method - Login method
   */
  async logLogin(method) {
    try {
      await analytics().logLogin({ method: method });
      AppEventsLogger.logEvent('login', { method: method });
      console.log(`Login logged: ${method}`);
    } catch (error) {
      console.error('Failed to log login:', error);
    }
  }

  /**
   * Track share event
   * @param {string} contentType - Type of content shared
   * @param {string} method - Share method (facebook, twitter, etc.)
   */
  async logShare(contentType, method) {
    try {
      await analytics().logShare({
        content_type: contentType,
        method: method,
      });
      AppEventsLogger.logEvent('share', {
        content_type: contentType,
        method: method,
      });
      console.log(`Share logged: ${contentType} via ${method}`);
    } catch (error) {
      console.error('Failed to log share:', error);
    }
  }

  /**
   * Track ad impression
   * @param {string} adId - Ad ID
   * @param {string} adPlacement - Ad placement
   */
  async logAdImpression(adId, adPlacement) {
    try {
      await this.logEvent('ad_impression', {
        ad_id: adId,
        ad_placement: adPlacement,
      });
      console.log(`Ad impression logged: ${adId}`);
    } catch (error) {
      console.error('Failed to log ad impression:', error);
    }
  }

  /**
   * Track feature usage
   * @param {string} featureName - Name of the feature
   * @param {object} params - Additional parameters
   */
  async logFeatureUsage(featureName, params = {}) {
    try {
      await this.logEvent('feature_used', {
        feature_name: featureName,
        ...params,
      });
      console.log(`Feature usage logged: ${featureName}`);
    } catch (error) {
      console.error('Failed to log feature usage:', error);
    }
  }
}

// Export singleton instance
export default new AnalyticsService();
