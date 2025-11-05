# AI Creator Hub 🎨

A powerful multi-concept AI creative mobile application built with React Native and Expo. This app combines 8 different AI-powered features to create amazing content, including 3 special Christmas-themed modules.

## 💰 Monetization & Analytics Features

- **Subscription Management**: Adapty & RevenueCat integration
- **Analytics Tracking**: Firebase Analytics, Facebook Analytics, TikTok Analytics
- **Attribution**: Adjust SDK for marketing attribution
- **Paywall System**: Beautiful, customizable subscription paywall
- **Event Tracking**: Centralized analytics service for all platforms
- **Crash Reporting**: Firebase Crashlytics integration

## 🌟 Features

### 1. AI Video Generator 🎬
Create stunning cinematic video clips with AI
- Multiple video styles (Cinematic, Sci-Fi, Fantasy, Action, Drama, Futuristic)
- Customizable duration (3s, 5s, 10s, 15s)
- Text-to-video generation

### 2. Video from Image 📸
Transform static photos into animated videos
- Multiple animation styles (3D Rotate, Zoom, Pan & Tilt, Parallax, Morph, Particle)
- Support for multiple images
- Professional animations

### 3. Image from Text 🖼️
Generate stunning images from text descriptions
- Art styles: Realistic, Cartoon, Anime, Oil Painting, Cyberpunk, Fantasy
- Aspect ratios: Square (1:1), Portrait (9:16), Landscape (16:9)
- Negative prompt support

### 4. Future Baby Generator 👶
See your future baby with AI
- Upload parent photos
- Choose preferred gender (Boy, Girl, or Surprise)
- Realistic AI predictions

### 5. Animate Your Memories 💫
Bring your cherished photos to life
- Animation effects: Smile, Blink, Nod, Wave, Talk, Dance
- Add voice or music
- Perfect for family photos

### 6. Christmas Character Transform 🎅
Transform into Christmas characters
- Characters: Santa Claus, Mrs. Claus, Elf, Reindeer, Snowman, Angel
- Backgrounds: North Pole, Fireplace, Gift Factory, Snowy Forest
- Festive photo transformations

### 7. Christmas Card Creator 🎄
Create animated holiday greeting cards
- Themes: Classic, Modern, Fantasy, Tropical, Elegant, Cozy
- Add custom greetings and recipient names
- Background music options (Jingle Bells, Silent Night, Deck the Halls)
- Personalized video cards

### 8. Christmas Story Creator 📖
Generate magical Christmas story videos
- Story types: Adventure, Comedy, Magic, Family, Mystery, Classic
- Choose narrator voice (Santa, Mrs. Claus, Elf, Child)
- Customizable duration (15s, 30s, 60s, 90s)
- AI-generated narration, music, and visuals

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)
- Firebase account
- Adapty or RevenueCat account (for subscriptions)
- Facebook Developer account
- Optional: TikTok Business account, Adjust account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/toprakhuriyet/Projectx.git
cd Projectx
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. **Configure SDKs** (Important!):

   Follow the detailed setup guide in [SETUP.md](./SETUP.md) to configure:
   - Firebase Analytics & Crashlytics
   - Adapty or RevenueCat (subscription management)
   - Facebook SDK
   - TikTok SDK (optional)
   - Adjust (attribution)

   **Quick Configuration:**

   Edit `src/config/SDKConfig.js` and add your API keys:
   ```javascript
   export const SDKConfig = {
     adapty: {
       publicKey: 'YOUR_ADAPTY_KEY', // Get from Adapty Dashboard
     },
     facebook: {
       appId: 'YOUR_FACEBOOK_APP_ID', // Get from Facebook Developers
       clientToken: 'YOUR_CLIENT_TOKEN',
     },
     // ... more configurations
   };
   ```

4. Start the development server:
```bash
npm start
# or
yarn start
```

5. Run on iOS:
```bash
npm run ios
# or
yarn ios
```

6. Run on Android:
```bash
npm run android
# or
yarn android
```

## 📱 Platform Support

- ✅ iOS (iPhone & iPad)
- ✅ Android (Phones & Tablets)
- 🌐 Web (Basic support)

## 🏗️ Project Structure

```
Projectx/
├── App.js                      # Main app with SDK initialization
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js       # Main home screen
│   │   ├── PaywallScreen.js    # Subscription paywall
│   │   ├── AIVideoGeneratorScreen.js
│   │   ├── VideoFromImageScreen.js
│   │   ├── ImageFromTextScreen.js
│   │   ├── FutureBabyGeneratorScreen.js
│   │   ├── AnimateMemoriesScreen.js
│   │   ├── ChristmasCharacterScreen.js
│   │   ├── ChristmasCardScreen.js
│   │   └── ChristmasStoryScreen.js
│   ├── services/
│   │   ├── AnalyticsService.js    # Centralized analytics
│   │   ├── AdaptyService.js       # Subscription management
│   │   ├── RevenueCatService.js   # Alternative subscription
│   │   └── SDKInitializer.js      # SDK initialization
│   └── config/
│       └── SDKConfig.js           # All SDK configurations
├── package.json
├── app.json                       # Expo & SDK configuration
├── SETUP.md                       # SDK setup guide
└── babel.config.js
```

## 🎨 Design Features

- **Dark Mode UI**: Beautiful dark theme with gradient colors
- **Smooth Animations**: React Native Reanimated for smooth transitions
- **Gesture Support**: React Native Gesture Handler
- **Linear Gradients**: Eye-catching gradient backgrounds for each concept
- **Icon Library**: Ionicons from @expo/vector-icons

## 🔧 Technologies Used

### Core Framework
- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **React Navigation**: Navigation between screens

### UI & Design
- **Expo Linear Gradient**: Beautiful gradient backgrounds
- **React Native Reanimated**: Advanced animations
- **React Native Gesture Handler**: Touch gestures
- **Ionicons**: Vector icons

### Media & Content
- **Expo Image Picker**: Photo selection and camera access
- **Expo AV**: Audio/video playback
- **Expo File System**: File management

### Monetization
- **Adapty SDK**: Subscription & paywall management
- **RevenueCat**: Alternative subscription management
- **In-App Purchases**: iOS & Android native purchases

### Analytics & Attribution
- **Firebase Analytics**: User behavior tracking
- **Firebase Crashlytics**: Crash reporting
- **Facebook SDK**: Facebook Analytics & Ads
- **TikTok SDK**: TikTok Analytics & Ads
- **Adjust SDK**: Marketing attribution tracking

### Data Storage
- **AsyncStorage**: Local data persistence

## 🎯 Future Enhancements

### AI Integration
- [ ] OpenAI/GPT integration for text generation
- [ ] Stable Diffusion for image generation
- [ ] Runway ML for video generation
- [ ] ElevenLabs for voice synthesis

### Features
- [ ] Video preview and playback
- [ ] Share generated content to social media
- [ ] Save history of generated content
- [ ] User accounts and cloud storage
- [ ] More Christmas themes and seasonal updates
- [ ] Multi-language support

### Monetization
- [x] Subscription management (Adapty/RevenueCat)
- [x] Paywall system
- [ ] Lifetime purchases
- [ ] Gift subscriptions
- [ ] Referral program

### Analytics
- [x] Firebase Analytics integration
- [x] Facebook Pixel integration
- [x] TikTok Pixel integration
- [x] Adjust attribution
- [ ] A/B testing framework
- [ ] Cohort analysis
- [ ] Revenue analytics dashboard

## 📊 SDK Usage Examples

### Track Custom Events

```javascript
import AnalyticsService from './src/services/AnalyticsService';

// Track user action
await AnalyticsService.logEvent('button_clicked', {
  button_name: 'generate_video',
  screen: 'home',
});

// Track content creation
await AnalyticsService.logContentCreated('video', 'ai_generator', {
  duration: 10,
  style: 'cinematic',
});

// Track feature usage
await AnalyticsService.logFeatureUsage('christmas_character', {
  character_type: 'santa',
});
```

### Show Paywall

```javascript
// Navigate to paywall
navigation.navigate('Paywall', { source: 'home' });

// Check subscription status
import AdaptyService from './src/services/AdaptyService';

const isSubscribed = await AdaptyService.hasActiveSubscription();
if (!isSubscribed) {
  navigation.navigate('Paywall');
}
```

### Identify User

```javascript
import SDKInitializer from './src/services/SDKInitializer';

// When user signs in
await SDKInitializer.identifyUser('user_123', {
  email: 'user@example.com',
  firstName: 'John',
  lastName: 'Doe',
});
```

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Toprak Huriyet

## 🙏 Acknowledgments

- Expo team for amazing tools
- React Native community
- Adapty for subscription management
- Firebase for analytics and crashlytics
- All open source contributors

## 📚 Documentation

- [Setup Guide](./SETUP.md) - Detailed SDK configuration guide
- [Adapty Docs](https://docs.adapty.io/)
- [RevenueCat Docs](https://docs.revenuecat.com/)
- [Firebase Docs](https://firebase.google.com/docs)
- [React Native Docs](https://reactnative.dev/)

---

**Note**: This project includes complete SDK integration for monetization and analytics. Configure your API keys in `src/config/SDKConfig.js` before running.
