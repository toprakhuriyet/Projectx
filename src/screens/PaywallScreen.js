import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AdaptyService from '../services/AdaptyService';
import AnalyticsService from '../services/AnalyticsService';

export default function PaywallScreen({ navigation, route }) {
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [paywall, setPaywall] = useState(null);

  const source = route?.params?.source || 'home';

  useEffect(() => {
    initializePaywall();
    // Track paywall view
    AnalyticsService.logPaywallView('main_paywall', source);
  }, []);

  const initializePaywall = async () => {
    try {
      setLoading(true);

      // Get paywall
      const paywallData = await AdaptyService.getPaywall('main_paywall');

      if (paywallData) {
        setPaywall(paywallData);

        // Get products
        const productsData = await AdaptyService.getPaywallProducts(paywallData);
        setProducts(productsData);

        // Log paywall shown
        await AdaptyService.logShowPaywall(paywallData);

        // Pre-select recommended product (usually middle one)
        if (productsData.length > 0) {
          const recommendedIndex = Math.floor(productsData.length / 2);
          setSelectedProduct(productsData[recommendedIndex]);
        }
      }
    } catch (error) {
      console.error('Failed to load paywall:', error);
      Alert.alert('Error', 'Failed to load subscription options');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (!selectedProduct) {
      Alert.alert('Error', 'Please select a subscription plan');
      return;
    }

    try {
      setPurchasing(true);

      // Track purchase attempt
      await AnalyticsService.logEvent('purchase_attempt', {
        product_id: selectedProduct.vendorProductId,
        price: selectedProduct.price,
        currency: selectedProduct.currencyCode,
      });

      const result = await AdaptyService.makePurchase(selectedProduct);

      if (result.success) {
        Alert.alert(
          'Success! 🎉',
          'Your subscription is now active. Enjoy unlimited access to all features!',
          [
            {
              text: 'Start Creating',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Purchase Failed', result.error || 'Please try again');
      }
    } catch (error) {
      console.error('Purchase error:', error);
      Alert.alert('Error', 'Failed to complete purchase');
    } finally {
      setPurchasing(false);
    }
  };

  const handleRestore = async () => {
    try {
      setLoading(true);

      const result = await AdaptyService.restorePurchases();

      if (result.success) {
        const hasActive = await AdaptyService.hasActiveSubscription();

        if (hasActive) {
          Alert.alert(
            'Restored Successfully! 🎉',
            'Your subscription has been restored.',
            [
              {
                text: 'Continue',
                onPress: () => navigation.goBack(),
              },
            ]
          );
        } else {
          Alert.alert(
            'No Purchases Found',
            'We could not find any active subscriptions to restore.'
          );
        }
      } else {
        Alert.alert('Error', result.error || 'Failed to restore purchases');
      }
    } catch (error) {
      console.error('Restore error:', error);
      Alert.alert('Error', 'Failed to restore purchases');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (product) => {
    return `${product.currencySymbol || ''}${product.price} ${product.currencyCode}`;
  };

  const getSubscriptionPeriod = (product) => {
    const period = product.subscriptionPeriod;
    if (!period) return 'Lifetime';

    const unit = period.unit.toLowerCase();
    const number = period.numberOfUnits;

    if (number === 1) {
      return unit === 'month' ? 'Monthly' : unit === 'year' ? 'Yearly' : unit;
    }

    return `${number} ${unit}s`;
  };

  const renderProductCard = (product, index) => {
    const isSelected = selectedProduct?.vendorProductId === product.vendorProductId;
    const isPopular = index === Math.floor(products.length / 2);

    return (
      <TouchableOpacity
        key={product.vendorProductId}
        style={[styles.productCard, isSelected && styles.productCardSelected]}
        onPress={() => setSelectedProduct(product)}
      >
        {isPopular && (
          <View style={styles.popularBadge}>
            <Text style={styles.popularText}>MOST POPULAR</Text>
          </View>
        )}

        <View style={styles.productContent}>
          <Text style={styles.productName}>{product.localizedTitle}</Text>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>{formatPrice(product)}</Text>
            <Text style={styles.period}>/ {getSubscriptionPeriod(product)}</Text>
          </View>

          {product.introductoryDiscount && (
            <View style={styles.trialBadge}>
              <Ionicons name="gift" size={16} color="#4CAF50" />
              <Text style={styles.trialText}>
                {product.introductoryDiscount.localizedSubscriptionPeriod} Free Trial
              </Text>
            </View>
          )}

          <Text style={styles.productDescription}>
            {product.localizedDescription}
          </Text>
        </View>

        {isSelected && (
          <View style={styles.checkmark}>
            <Ionicons name="checkmark-circle" size={28} color="#4CAF50" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderFeatures = () => {
    const features = [
      { icon: 'infinite', text: 'Unlimited AI generations' },
      { icon: 'flash', text: 'Priority processing' },
      { icon: 'videocam', text: 'HD video exports' },
      { icon: 'images', text: 'No watermarks' },
      { icon: 'cloud-download', text: 'Download all creations' },
      { icon: 'sparkles', text: 'Premium effects & filters' },
      { icon: 'gift', text: 'Early access to new features' },
      { icon: 'headset', text: 'Priority support' },
    ];

    return (
      <View style={styles.featuresContainer}>
        <Text style={styles.featuresTitle}>Premium Features</Text>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureRow}>
            <Ionicons name={feature.icon} size={24} color="#4CAF50" />
            <Text style={styles.featureText}>{feature.text}</Text>
          </View>
        ))}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading subscription options...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={styles.background}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Go Premium</Text>
            <Text style={styles.headerSubtitle}>
              Unlock unlimited creativity with all features
            </Text>

            <View style={styles.crownIcon}>
              <Ionicons name="trophy" size={60} color="#FFD700" />
            </View>
          </View>

          {/* Features */}
          {renderFeatures()}

          {/* Subscription Plans */}
          <View style={styles.plansContainer}>
            <Text style={styles.plansTitle}>Choose Your Plan</Text>
            {products.map((product, index) => renderProductCard(product, index))}
          </View>

          {/* Purchase Button */}
          <TouchableOpacity
            style={styles.purchaseButton}
            onPress={handlePurchase}
            disabled={purchasing || !selectedProduct}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.purchaseGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {purchasing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name="lock-open" size={24} color="#fff" />
                  <Text style={styles.purchaseButtonText}>Subscribe Now</Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Restore Button */}
          <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
            <Text style={styles.restoreText}>Restore Purchases</Text>
          </TouchableOpacity>

          {/* Legal */}
          <View style={styles.legalContainer}>
            <Text style={styles.legalText}>
              Subscription automatically renews unless cancelled at least 24 hours before
              the end of the current period. Payment will be charged to your App Store or
              Google Play account.
            </Text>
            <View style={styles.legalLinks}>
              <TouchableOpacity>
                <Text style={styles.linkText}>Terms of Service</Text>
              </TouchableOpacity>
              <Text style={styles.separator}>•</Text>
              <TouchableOpacity>
                <Text style={styles.linkText}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    marginTop: 8,
    textAlign: 'center',
  },
  crownIcon: {
    marginTop: 20,
  },
  featuresContainer: {
    padding: 20,
    paddingTop: 0,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 16,
  },
  plansContainer: {
    padding: 20,
    paddingTop: 0,
  },
  plansTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  productCard: {
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  productCardSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#1e2a4a',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#FF5722',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  productContent: {
    paddingRight: 40,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  period: {
    fontSize: 14,
    color: '#999',
    marginLeft: 4,
  },
  trialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  trialText: {
    color: '#4CAF50',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: 'bold',
  },
  productDescription: {
    color: '#999',
    fontSize: 13,
    lineHeight: 18,
  },
  checkmark: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  purchaseButton: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  purchaseGradient: {
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  restoreButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  restoreText: {
    color: '#667eea',
    fontSize: 16,
  },
  legalContainer: {
    padding: 20,
    paddingTop: 30,
  },
  legalText: {
    color: '#666',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 12,
  },
  legalLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkText: {
    color: '#667eea',
    fontSize: 12,
  },
  separator: {
    color: '#666',
    marginHorizontal: 8,
  },
});
