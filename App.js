import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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

const Stack = createNativeStackNavigator();

export default function App() {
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
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
