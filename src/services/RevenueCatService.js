/**
 * RevenueCat Service for Subscription Management
 *
 * Alternative subscription management using RevenueCat SDK
 * Use either Adapty or RevenueCat, not both simultaneously
 *
 * This service handles:
 * - Subscription management
 * - Purchase processing
 * - Offering management
 * - Restore purchases
 *
 * Usage:
 * import RevenueCatService from './services/RevenueCatService';
 *
 * await RevenueCatService.initialize();
 * const offerings = await RevenueCatService.getOfferings();
 * await RevenueCatService.purchasePackage(package);
 */

import Purchases from 'react-native-purchases';
import AnalyticsService from './AnalyticsService';
import { Platform } from 'react-native';

class RevenueCatService {
  constructor() {
    this.isInitialized = false;
    this.customerInfo = null;
    this.offerings = null;
  }

  /**
   * Initialize RevenueCat SDK
   * @param {string} apiKey - RevenueCat API key (iOS or Android)
   */
  async initialize() {
    try {
      console.log('Initializing RevenueCat...');

      const apiKey =
        Platform.OS === 'ios'
          ? 'YOUR_IOS_API_KEY' // Replace with your iOS API key
          : 'YOUR_ANDROID_API_KEY'; // Replace with your Android API key

      // Configure SDK
      Purchases.configure({
        apiKey: apiKey,
        appUserID: null, // Will be set later with identify()
      });

      // Set debug logs (disable in production)
      Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);

      // Enable automatic collection of Apple Search Ads attribution (iOS only)
      if (Platform.OS === 'ios') {
        Purchases.setAutomaticAppleSearchAdsAttributionCollection(true);
      }

      // Get initial customer info
      this.customerInfo = await Purchases.getCustomerInfo();

      this.isInitialized = true;
      console.log('RevenueCat initialized successfully');

      return true;
    } catch (error) {
      console.error('Failed to initialize RevenueCat:', error);
      return false;
    }
  }

  /**
   * Identify user
   * @param {string} userId - User ID
   */
  async identify(userId) {
    try {
      const { customerInfo } = await Purchases.logIn(userId);
      this.customerInfo = customerInfo;
      console.log(`User identified: ${userId}`);
      return customerInfo;
    } catch (error) {
      console.error('Failed to identify user:', error);
      throw error;
    }
  }

  /**
   * Logout current user
   */
  async logout() {
    try {
      const { customerInfo } = await Purchases.logOut();
      this.customerInfo = customerInfo;
      console.log('User logged out from RevenueCat');
      return customerInfo;
    } catch (error) {
      console.error('Failed to logout:', error);
      throw error;
    }
  }

  /**
   * Get available offerings
   * @returns {Promise<object>} Offerings object
   */
  async getOfferings() {
    try {
      const offerings = await Purchases.getOfferings();
      this.offerings = offerings;

      if (offerings.current !== null) {
        console.log(
          `Current offering: ${offerings.current.identifier} with ${offerings.current.availablePackages.length} packages`
        );
      } else {
        console.log('No current offering found');
      }

      return offerings;
    } catch (error) {
      console.error('Failed to get offerings:', error);
      return null;
    }
  }

  /**
   * Purchase a package
   * @param {object} packageToPurchase - Package to purchase
   * @returns {Promise<object>} Purchase result
   */
  async purchasePackage(packageToPurchase) {
    try {
      console.log(`Purchasing package: ${packageToPurchase.identifier}`);

      const { customerInfo, productIdentifier } =
        await Purchases.purchasePackage(packageToPurchase);

      this.customerInfo = customerInfo;

      // Check if entitlement is active
      const isPro = customerInfo.entitlements.active['premium'] !== undefined;

      if (isPro) {
        console.log('Purchase successful - User is now Pro');

        // Track purchase
        const product = packageToPurchase.product;
        await AnalyticsService.logPurchase(
          productIdentifier,
          product.price,
          product.currencyCode,
          {
            package_identifier: packageToPurchase.identifier,
          }
        );

        return {
          success: true,
          customerInfo: customerInfo,
          productIdentifier: productIdentifier,
        };
      }

      return {
        success: false,
        error: 'Entitlement not active after purchase',
      };
    } catch (error) {
      console.error('Purchase failed:', error);

      // Check if user cancelled
      if (error.userCancelled) {
        console.log('User cancelled the purchase');
        await AnalyticsService.logEvent('purchase_cancelled');
      }

      return {
        success: false,
        error: error.message,
        userCancelled: error.userCancelled,
      };
    }
  }

  /**
   * Purchase a product
   * @param {object} product - Product to purchase
   * @returns {Promise<object>} Purchase result
   */
  async purchaseProduct(product) {
    try {
      console.log(`Purchasing product: ${product.identifier}`);

      const { customerInfo, productIdentifier } =
        await Purchases.purchaseProduct(product.identifier);

      this.customerInfo = customerInfo;

      // Track purchase
      await AnalyticsService.logPurchase(
        productIdentifier,
        product.price,
        product.currencyCode
      );

      return {
        success: true,
        customerInfo: customerInfo,
        productIdentifier: productIdentifier,
      };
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

      const customerInfo = await Purchases.restorePurchases();
      this.customerInfo = customerInfo;

      // Check if user has active entitlements
      const hasActiveEntitlements =
        Object.keys(customerInfo.entitlements.active).length > 0;

      console.log('Purchases restored successfully');

      // Track restore event
      await AnalyticsService.logEvent('restore_purchases', {
        has_active_entitlements: hasActiveEntitlements,
      });

      return {
        success: true,
        customerInfo: customerInfo,
        hasActiveEntitlements: hasActiveEntitlements,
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
   * Get customer info
   * @returns {Promise<object>} Customer info
   */
  async getCustomerInfo() {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      this.customerInfo = customerInfo;
      return customerInfo;
    } catch (error) {
      console.error('Failed to get customer info:', error);
      return null;
    }
  }

  /**
   * Check if user has active subscription
   * @param {string} entitlementId - Entitlement ID (default: 'premium')
   * @returns {Promise<boolean>}
   */
  async hasActiveSubscription(entitlementId = 'premium') {
    try {
      const customerInfo = await this.getCustomerInfo();

      if (customerInfo && customerInfo.entitlements.active[entitlementId]) {
        return true;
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
      const customerInfo = await this.getCustomerInfo();

      if (!customerInfo) {
        return {
          isActive: false,
          entitlements: {},
        };
      }

      const activeEntitlements = customerInfo.entitlements.active;
      const allEntitlements = customerInfo.entitlements.all;

      return {
        isActive: Object.keys(activeEntitlements).length > 0,
        activeEntitlements: activeEntitlements,
        allEntitlements: allEntitlements,
        originalAppUserId: customerInfo.originalAppUserId,
        requestDate: customerInfo.requestDate,
      };
    } catch (error) {
      console.error('Failed to get subscription status:', error);
      return {
        isActive: false,
        entitlements: {},
      };
    }
  }

  /**
   * Set user attributes
   * @param {object} attributes - User attributes
   */
  async setAttributes(attributes) {
    try {
      await Purchases.setAttributes(attributes);
      console.log('User attributes set:', attributes);
    } catch (error) {
      console.error('Failed to set attributes:', error);
    }
  }

  /**
   * Set email
   * @param {string} email - User email
   */
  async setEmail(email) {
    try {
      await Purchases.setEmail(email);
      console.log(`Email set: ${email}`);
    } catch (error) {
      console.error('Failed to set email:', error);
    }
  }

  /**
   * Set phone number
   * @param {string} phoneNumber - User phone number
   */
  async setPhoneNumber(phoneNumber) {
    try {
      await Purchases.setPhoneNumber(phoneNumber);
      console.log(`Phone number set: ${phoneNumber}`);
    } catch (error) {
      console.error('Failed to set phone number:', error);
    }
  }

  /**
   * Set display name
   * @param {string} displayName - User display name
   */
  async setDisplayName(displayName) {
    try {
      await Purchases.setDisplayName(displayName);
      console.log(`Display name set: ${displayName}`);
    } catch (error) {
      console.error('Failed to set display name:', error);
    }
  }

  /**
   * Set ad attribution data
   * @param {object} data - Attribution data
   * @param {string} network - Attribution network
   */
  async setAdAttributionData(data, network) {
    try {
      await Purchases.setAttributes({
        [`$${network.toLowerCase()}Attribution`]: JSON.stringify(data),
      });
      console.log(`Attribution data set for ${network}`);
    } catch (error) {
      console.error('Failed to set attribution data:', error);
    }
  }

  /**
   * Check intro eligibility
   * @param {Array} productIdentifiers - Array of product IDs
   * @returns {Promise<object>} Eligibility status
   */
  async checkIntroEligibility(productIdentifiers) {
    try {
      const eligibility = await Purchases.checkTrialOrIntroductoryPriceEligibility(
        productIdentifiers
      );
      console.log('Intro eligibility checked');
      return eligibility;
    } catch (error) {
      console.error('Failed to check intro eligibility:', error);
      return {};
    }
  }

  /**
   * Present code redemption sheet (iOS only)
   */
  async presentCodeRedemptionSheet() {
    try {
      if (Platform.OS === 'ios') {
        await Purchases.presentCodeRedemptionSheet();
        console.log('Code redemption sheet presented');
      }
    } catch (error) {
      console.error('Failed to present code redemption sheet:', error);
    }
  }

  /**
   * Sync purchases with server
   */
  async syncPurchases() {
    try {
      await Purchases.syncPurchases();
      console.log('Purchases synced');
    } catch (error) {
      console.error('Failed to sync purchases:', error);
    }
  }
}

// Export singleton instance
export default new RevenueCatService();
