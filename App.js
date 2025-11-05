import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Services
import SDKInitializer from './src/services/SDKInitializer';
import AnalyticsService from './src/services/AnalyticsService';
import { validateSDKConfig } from './src/config/SDKConfig';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import AIVideoGeneratorScreen from './src/screens/AIVideoGeneratorScreen';
import VideoFromImageScreen from './src/screens/VideoFromImageScreen';
import ImageFromTextScreen from './src/screens/ImageFromTextScreen';
import FutureBabyGeneratorScreen from './src/screens/FutureBabyGeneratorScreen';
import AnimateMemoriesScreen from './src/screens/AnimateMemoriesScreen';
import ChristmasCharacterScreen from './src/screens/ChristmasCharacterScreen';
import ChristmasCardScreen from './src/screens/ChristmasCardScreen';
import ChristmasStoryScreen from './src/screens/ChristmasStoryScreen';
import PaywallScreen from './src/screens/PaywallScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  const [initError, setInitError] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      console.log('🚀 Starting app initialization...');

      // Validate SDK configuration
      validateSDKConfig();

      // Initialize all SDKs
      await SDKInitializer.initialize();

      // Log app open event
      await AnalyticsService.logAppOpen();

      console.log('✅ App initialization complete');
    } catch (error) {
      console.error('❌ App initialization failed:', error);
      setInitError(error.message);
    } finally {
      setIsInitializing(false);
    }
  };

  if (isInitializing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Initializing AI Creator Hub...</Text>
      </View>
    );
  }

  if (initError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to initialize app</Text>
        <Text style={styles.errorDetail}>{initError}</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1a1a2e',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: 'AI Creator Hub',
              headerShown: false
            }}
          />
          <Stack.Screen
            name="AIVideoGenerator"
            component={AIVideoGeneratorScreen}
            options={{ title: 'AI Video Generator' }}
          />
          <Stack.Screen
            name="VideoFromImage"
            component={VideoFromImageScreen}
            options={{ title: 'Video from Image' }}
          />
          <Stack.Screen
            name="ImageFromText"
            component={ImageFromTextScreen}
            options={{ title: 'Image from Text' }}
          />
          <Stack.Screen
            name="FutureBabyGenerator"
            component={FutureBabyGeneratorScreen}
            options={{ title: 'Future Baby Generator' }}
          />
          <Stack.Screen
            name="AnimateMemories"
            component={AnimateMemoriesScreen}
            options={{ title: 'Animate Your Memories' }}
          />
          <Stack.Screen
            name="ChristmasCharacter"
            component={ChristmasCharacterScreen}
            options={{ title: 'Christmas Character Transform' }}
          />
          <Stack.Screen
            name="ChristmasCard"
            component={ChristmasCardScreen}
            options={{ title: 'Christmas Card Creator' }}
          />
          <Stack.Screen
            name="ChristmasStory"
            component={ChristmasStoryScreen}
            options={{ title: 'Christmas Story Creator' }}
          />
          <Stack.Screen
            name="Paywall"
            component={PaywallScreen}
            options={{
              title: 'Go Premium',
              presentation: 'modal',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  errorDetail: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
  },
});
