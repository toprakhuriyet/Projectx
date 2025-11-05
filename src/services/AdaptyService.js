/**
 * Adapty Service for Subscription Management
 *
 * This service handles all subscription-related operations using Adapty SDK:
 * - Paywall management
 * - Product fetching
 * - Purchase processing
 * - Subscription status checking
 * - Restore purchases
 *
 * Usage:
 * import AdaptyService from './services/AdaptyService';
 *
 * await AdaptyService.initialize();
 * const paywalls = await AdaptyService.getPaywalls();
 * await AdaptyService.makePurchase(product);
 */

import { adapty } from 'react-native-adapty';
import AnalyticsService from './AnalyticsService';

class AdaptyService {
  constructor() {
    this.isInitialized = false;
    this.currentProfile = null;
    this.paywalls = [];
  }

  /**
   * Initialize Adapty SDK
   * @param {string} apiKey - Adapty API key
   */
  async initialize(apiKey = 'YOUR_ADAPTY_PUBLIC_KEY') {
    try {
      console.log('Initializing Adapty...');

      await adapty.activate(apiKey, {
        observerMode: false, // Set to true if using RevenueCat simultaneously
        customerUserId: null,
        logLevel: 'verbose',
      });

      // Get current profile
      this.currentProfile = await adapty.getProfile();

      this.isInitialized = true;
      console.log('Adapty initialized successfully');

      // Update user properties
      await this.updateUserAttributes();

      return true;
    } catch (error) {
      console.error('Failed to initialize Adapty:', error);
      return false;
    }
  }

  /**
   * Identify user with custom ID
   * @param {string} userId - User ID
   */
  async identify(userId) {
    try {
      await adapty.identify(userId);
      console.log(`User identified: ${userId}`);
    } catch (error) {
      console.error('Failed to identify user:', error);
    }
  }

  /**
   * Update user attributes
   * @param {object} attributes - User attributes
   */
  async updateUserAttributes(attributes = {}) {
    try {
      const builder = new adapty.ProfileParameterBuilder()
        .setEmail(attributes.email)
        .setPhoneNumber(attributes.phone)
        .setFirstName(attributes.firstName)
        .setLastName(attributes.lastName)
        .setGender(attributes.gender)
        .setBirthday(attributes.birthday)
        .setCustomAttribute('app_version', attributes.appVersion)
        .setCustomAttribute('platform', attributes.platform);

      await adapty.updateProfile(builder.build());
      console.log('User attributes updated');
    } catch (error) {
      console.error('Failed to update user attributes:', error);
    }
  }

  /**
   * Get all paywalls
   * @returns {Promise<Array>} Array of paywalls
   */
  async getPaywalls() {
    try {
      const paywalls = await adapty.getPaywalls();
      this.paywalls = paywalls;
      console.log(`Fetched ${paywalls.length} paywalls`);
      return paywalls;
    } catch (error) {
      console.error('Failed to get paywalls:', error);
      return [];
    }
  }

  /**
   * Get specific paywall by ID
   * @param {string} paywallId - Paywall ID
   * @returns {Promise<object>} Paywall object
   */
  async getPaywall(paywallId) {
    try {
      const paywall = await adapty.getPaywall(paywallId);
      console.log(`Fetched paywall: ${paywallId}`);

      // Track paywall view
      await AnalyticsService.logPaywallView(paywallId, 'direct');

      return paywall;
    } catch (error) {
      console.error('Failed to get paywall:', error);
      return null;
    }
  }

  /**
   * Get products for a paywall
   * @param {object} paywall - Paywall object
   * @returns {Promise<Array>} Array of products
   */
  async getPaywallProducts(paywall) {
    try {
      const products = await adapty.getPaywallProducts(paywall);
      console.log(`Fetched ${products.length} products for paywall`);
      return products;
    } catch (error) {
      console.error('Failed to get products:', error);
      return [];
    }
  }

  /**
   * Make a purchase
   * @param {object} product - Product to purchase
   * @returns {Promise<object>} Purchase result
   */
  async makePurchase(product) {
    try {
      console.log(`Making purchase: ${product.vendorProductId}`);

      const result = await adapty.makePurchase(product);

      if (result) {
        console.log('Purchase successful:', result);

        // Track purchase
        await AnalyticsService.logPurchase(
          product.vendorProductId,
          product.price,
          product.currencyCode,
          {
            subscription_period: product.subscriptionPeriod?.unit,
          }
        );

        // Update profile
        this.currentProfile = await adapty.getProfile();

        return {
          success: true,
          profile: this.currentProfile,
        };
      }
    } catch (error) {
      console.error('Purchase failed:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Restore purchases
   * @returns {Promise<object>} Restore result
   */
  async restorePurchases() {
    try {
      console.log('Restoring purchases...');

      const profile = await adapty.restorePurchases();
      this.currentProfile = profile;

      console.log('Purchases restored successfully');

      // Track restore event
      await AnalyticsService.logEvent('restore_purchases');

      return {
        success: true,
        profile: profile,
      };
    } catch (error) {
      console.error('Failed to restore purchases:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Get current profile
   * @returns {Promise<object>} User profile
   */
  async getProfile() {
    try {
      const profile = await adapty.getProfile();
      this.currentProfile = profile;
      return profile;
    } catch (error) {
      console.error('Failed to get profile:', error);
      return null;
    }
  }

  /**
   * Check if user has active subscription
   * @param {string} accessLevel - Access level to check (e.g., 'premium')
   * @returns {Promise<boolean>}
   */
  async hasActiveSubscription(accessLevel = 'premium') {
    try {
      const profile = await this.getProfile();

      if (profile && profile.accessLevels && profile.accessLevels[accessLevel]) {
        const access = profile.accessLevels[accessLevel];
        return access.isActive;
      }

      return false;
    } catch (error) {
      console.error('Failed to check subscription status:', error);
      return false;
    }
  }

  /**
   * Get subscription status
   * @returns {Promise<object>} Subscription status info
   */
  async getSubscriptionStatus() {
    try {
      const profile = await this.getProfile();

      if (!profile) {
        return {
          isActive: false,
          expiresAt: null,
          productId: null,
        };
      }

      const premiumAccess = profile.accessLevels?.premium;

      if (premiumAccess && premiumAccess.isActive) {
        return {
          isActive: true,
          expiresAt: premiumAccess.expiresAt,
          productId: premiumAccess.vendorProductId,
          isLifetime: premiumAccess.isLifetime,
          willRenew: premiumAccess.willRenew,
          isInGracePeriod: premiumAccess.isInGracePeriod,
          activeIntroductoryOfferType: premiumAccess.activeIntroductoryOfferType,
        };
      }

      return {
        isActive: false,
        expiresAt: null,
        productId: null,
      };
    } catch (error) {
      console.error('Failed to get subscription status:', error);
      return {
        isActive: false,
        expiresAt: null,
        productId: null,
      };
    }
  }

  /**
   * Log paywall shown event
   * @param {object} paywall - Paywall object
   */
  async logShowPaywall(paywall) {
    try {
      await adapty.logShowPaywall(paywall);
      console.log(`Paywall shown logged: ${paywall.id}`);
    } catch (error) {
      console.error('Failed to log paywall shown:', error);
    }
  }

  /**
   * Set fallback paywalls (offline support)
   * @param {string} paywallsJson - JSON string of paywalls
   */
  async setFallbackPaywalls(paywallsJson) {
    try {
      await adapty.setFallbackPaywalls(paywallsJson);
      console.log('Fallback paywalls set');
    } catch (error) {
      console.error('Failed to set fallback paywalls:', error);
    }
  }

  /**
   * Logout (clear user data)
   */
  async logout() {
    try {
      await adapty.logout();
      this.currentProfile = null;
      console.log('User logged out from Adapty');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  }

  /**
   * Get intro offer eligibility
   * @param {Array} products - Array of products
   * @returns {Promise<object>} Eligibility status
   */
  async getIntroEligibility(products) {
    try {
      const eligibility = await adapty.getProductsIntroductoryOfferEligibility(
        products
      );
      console.log('Intro offer eligibility fetched');
      return eligibility;
    } catch (error) {
      console.error('Failed to get intro eligibility:', error);
      return {};
    }
  }

  /**
   * Present code redemption sheet (iOS only)
   */
  async presentCodeRedemptionSheet() {
    try {
      await adapty.presentCodeRedemptionSheet();
      console.log('Code redemption sheet presented');
    } catch (error) {
      console.error('Failed to present code redemption sheet:', error);
    }
  }
}

// Export singleton instance
export default new AdaptyService();
