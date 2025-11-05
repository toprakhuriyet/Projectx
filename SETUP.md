# SDK Setup Guide 🔧

This guide will help you set up all the required SDKs for the AI Creator Hub app.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Firebase Setup](#firebase-setup)
- [Adapty Setup](#adapty-setup)
- [RevenueCat Setup](#revenuecat-setup)
- [Facebook SDK Setup](#facebook-sdk-setup)
- [TikTok SDK Setup](#tiktok-sdk-setup)
- [Adjust Setup](#adjust-setup)
- [Final Configuration](#final-configuration)

---

## Prerequisites

Before starting, make sure you have:
- ✅ React Native development environment set up
- ✅ iOS/Android developer accounts
- ✅ Access to Firebase Console
- ✅ Access to Facebook Developer Console
- ✅ Adapty or RevenueCat account

---

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `AI Creator Hub`
4. Enable Google Analytics (recommended)
5. Create project

### 2. Add iOS App

1. In Firebase Console, click "Add app" → iOS
2. Bundle ID: `com.projectx.aicreatorhub`
3. Download `GoogleService-Info.plist`
4. Place it in project root: `/ios/` directory

### 3. Add Android App

1. In Firebase Console, click "Add app" → Android
2. Package name: `com.projectx.aicreatorhub`
3. Download `google-services.json`
4. Place it in project root: `/android/app/` directory

### 4. Enable Firebase Services

In Firebase Console, enable:
- ✅ Analytics
- ✅ Crashlytics
- ✅ Cloud Messaging (optional)

### 5. Update Configuration

No code changes needed - Firebase is auto-configured via plugins in `app.json`

---

## Adapty Setup

### 1. Create Adapty Account

1. Go to [Adapty](https://adapty.io/)
2. Sign up for an account
3. Create a new app

### 2. Get API Keys

1. In Adapty Dashboard → Settings → General
2. Copy **Public SDK Key**

### 3. Configure Products

1. Go to Products section
2. Create access level: `premium`
3. Create products (subscriptions):
   - Weekly: `ai_creator_weekly`
   - Monthly: `ai_creator_monthly`
   - Yearly: `ai_creator_yearly`

### 4. Create Paywall

1. Go to Paywalls section
2. Create paywall: `main_paywall`
3. Add products to paywall
4. Design paywall using Adapty Paywall Builder

### 5. Connect App Stores

#### iOS (App Store Connect)
1. In Adapty Dashboard → Integrations → App Store
2. Upload In-App Purchase Key (p8 file)
3. Enter Key ID and Issuer ID

#### Android (Google Play Console)
1. In Adapty Dashboard → Integrations → Google Play
2. Upload Service Account JSON
3. Link package name

### 6. Update Code

Edit `src/config/SDKConfig.js`:

```javascript
adapty: {
  publicKey: 'public_live_YOUR_KEY_HERE', // Replace with your key
  observerMode: false,
  logLevel: 'verbose',
},
```

---

## RevenueCat Setup

> **Note:** Use EITHER Adapty OR RevenueCat, not both

### 1. Create RevenueCat Account

1. Go to [RevenueCat](https://www.revenuecat.com/)
2. Sign up and create project

### 2. Get API Keys

1. Dashboard → Project Settings → API Keys
2. Copy iOS and Android API keys

### 3. Configure Products

1. Go to Products section
2. Create entitlement: `premium`
3. Add products:
   - `ai_creator_weekly`
   - `ai_creator_monthly`
   - `ai_creator_yearly`

### 4. Create Offering

1. Go to Offerings section
2. Create offering: `default`
3. Add packages

### 5. Update Code

Edit `src/config/SDKConfig.js`:

```javascript
revenueCat: {
  iosApiKey: 'appl_YOUR_IOS_KEY',
  androidApiKey: 'goog_YOUR_ANDROID_KEY',
  enabled: true, // Set to true to use RevenueCat
},

adapty: {
  // ... keep adapty config but app will use RevenueCat
  observerMode: true, // Important if using both
},
```

---

## Facebook SDK Setup

### 1. Create Facebook App

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click "My Apps" → "Create App"
3. Select "Consumer" or "Business"
4. App Display Name: `AI Creator Hub`

### 2. Get App ID and Client Token

1. Dashboard → Settings → Basic
2. Copy:
   - **App ID**
   - **Client Token** (generate if not exists)

### 3. Configure Platforms

#### iOS Setup
1. Dashboard → Settings → Basic → Add Platform → iOS
2. Bundle ID: `com.projectx.aicreatorhub`
3. Enable Single Sign On

#### Android Setup
1. Dashboard → Settings → Basic → Add Platform → Android
2. Package Name: `com.projectx.aicreatorhub`
3. Add key hashes:

```bash
# Debug key hash
keytool -exportcert -alias androiddebugkey -keystore ~/.android/debug.keystore | openssl sha1 -binary | openssl base64

# Release key hash (when you have release keystore)
keytool -exportcert -alias YOUR_RELEASE_KEY_ALIAS -keystore YOUR_RELEASE_KEY_PATH | openssl sha1 -binary | openssl base64
```

### 4. Enable Facebook Products

- ✅ Facebook Login
- ✅ App Events (Analytics)

### 5. Update Configuration

Edit `src/config/SDKConfig.js`:

```javascript
facebook: {
  appId: '1234567890', // Your App ID
  appName: 'AI Creator Hub',
  clientToken: 'YOUR_CLIENT_TOKEN',
  autoLogAppEvents: true,
  enableAdvertiserTracking: true,
},
```

Edit `app.json`:

```json
{
  "appID": "YOUR_FACEBOOK_APP_ID",
  "clientToken": "YOUR_FACEBOOK_CLIENT_TOKEN"
}
```

### 6. iOS Additional Setup

Add to `Info.plist`:

```xml
<key>FacebookAppID</key>
<string>YOUR_FACEBOOK_APP_ID</string>
<key>FacebookClientToken</key>
<string>YOUR_FACEBOOK_CLIENT_TOKEN</string>
<key>FacebookDisplayName</key>
<string>AI Creator Hub</string>
```

---

## TikTok SDK Setup

### 1. Create TikTok For Business Account

1. Go to [TikTok For Business](https://ads.tiktok.com/)
2. Create business account
3. Set up Marketing API access

### 2. Get TikTok App ID

1. TikTok Ads Manager → Tools → Events
2. Create Web/App Event
3. Copy App ID

### 3. Update Configuration

Edit `src/config/SDKConfig.js`:

```javascript
tiktok: {
  appId: 'YOUR_TIKTOK_APP_ID',
  enabled: true,
},
```

### 4. TikTok SDK Installation

TikTok SDK requires manual installation:

```bash
# iOS
cd ios
pod install

# Android - add to android/app/build.gradle
implementation 'com.tiktok.open.sdk:tiktok-open-sdk:2.3.0'
```

---

## Adjust Setup

### 1. Create Adjust Account

1. Go to [Adjust](https://www.adjust.com/)
2. Sign up and create app

### 2. Get App Token

1. Dashboard → Apps → Your App
2. Copy **App Token**

### 3. Create Events

Create these events in Adjust Dashboard:
- Purchase Event → Get token
- Subscription Event → Get token
- Trial Start Event → Get token
- Registration Event → Get token

### 4. Update Configuration

Edit `src/config/SDKConfig.js`:

```javascript
adjust: {
  appToken: 'YOUR_ADJUST_APP_TOKEN',
  environment: 'production', // or 'sandbox' for testing
  logLevel: 'verbose',
  events: {
    purchase: 'abc123',
    subscription: 'def456',
    trial: 'ghi789',
    registration: 'jkl012',
  },
},
```

---

## Final Configuration

### 1. Update All API Keys

Edit `src/config/SDKConfig.js` and replace ALL placeholder values:

```javascript
export const SDKConfig = {
  adapty: {
    publicKey: 'YOUR_ACTUAL_KEY', // ← Replace this
  },
  facebook: {
    appId: 'YOUR_ACTUAL_APP_ID', // ← Replace this
    clientToken: 'YOUR_ACTUAL_TOKEN', // ← Replace this
  },
  // ... etc
};
```

### 2. Update app.json

Replace placeholders in `app.json`:
- Facebook App ID
- Facebook Client Token
- Google Mobile Ads App ID (if using)
- EAS Project ID

### 3. Install Dependencies

```bash
npm install
# or
yarn install

# iOS only
cd ios && pod install && cd ..
```

### 4. Test SDKs

Run the app and check logs:

```bash
npm start
npm run ios  # or npm run android
```

Look for:
- ✅ Firebase Analytics initialized
- ✅ Adapty/RevenueCat initialized
- ✅ Facebook SDK initialized
- ✅ All SDKs ready

### 5. Verify Analytics

Test analytics by:
1. Opening the app
2. Navigating between screens
3. Viewing paywall
4. Check Firebase/Facebook dashboards for events

---

## Troubleshooting

### Firebase Not Working
- ✅ Check `google-services.json` and `GoogleService-Info.plist` are in correct locations
- ✅ Verify package/bundle IDs match exactly
- ✅ Rebuild app after adding config files

### Adapty/RevenueCat Errors
- ✅ Verify API keys are correct
- ✅ Check products are configured in dashboard
- ✅ Test with sandbox accounts first
- ✅ Ensure App Store/Play Store integration is complete

### Facebook SDK Issues
- ✅ App ID and Client Token are correct
- ✅ Key hashes added for Android
- ✅ Bundle ID matches for iOS
- ✅ App is not in development mode (for production)

### Build Errors
- ✅ Run `npx expo prebuild` to regenerate native files
- ✅ Clear cache: `npx expo start --clear`
- ✅ iOS: `cd ios && pod deintegrate && pod install`
- ✅ Android: Clean build in Android Studio

---

## Testing Checklist

Before going to production:

- [ ] Firebase Analytics receiving events
- [ ] Crashlytics reporting test crashes
- [ ] Paywall loads products correctly
- [ ] Test purchase works (sandbox)
- [ ] Restore purchases works
- [ ] Facebook events being sent
- [ ] TikTok events working (if integrated)
- [ ] Adjust attribution tracking
- [ ] All API keys are production keys (not test)

---

## Support

- **Adapty Docs**: https://docs.adapty.io/
- **RevenueCat Docs**: https://docs.revenuecat.com/
- **Firebase Docs**: https://firebase.google.com/docs
- **Facebook SDK Docs**: https://developers.facebook.com/docs
- **Adjust Docs**: https://help.adjust.com/

---

**Need Help?** Check the logs in `src/services/` files for detailed error messages.

Good luck! 🚀
