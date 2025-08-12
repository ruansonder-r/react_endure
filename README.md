# Endure Fitness App

A comprehensive React Native fitness application with dynamic quiz system, exercise tracking, and admin management capabilities.

## Features

### Core Features
- **Dynamic Quiz System**: Multi-question fitness assessment with configurable questions and scoring
- **Personalized Recommendations**: AI-powered fitness plan recommendations based on quiz results
- **Exercise Tracking**: Log and track workouts with user-specific data
- **Fitness Articles**: Rich content with support for images and videos
- **Admin Panel**: Comprehensive content management system

### Technical Features
- **Authentication**: Firebase Auth with user/admin role management
- **Real-time Database**: Firestore for dynamic content and user data
- **Modern UI**: NativeWind (Tailwind CSS) for consistent, responsive design
- **Cross-platform**: Works on iOS and Android
- **Type Safety**: Full TypeScript support
- **Testing**: Comprehensive unit tests

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd endure-fitness-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup** ⚠️ **IMPORTANT**
   
   **🔥 The Firebase configuration files are NOT included in this repository for security reasons.**
   
   You MUST set up your own Firebase project:
   - See detailed instructions in [`FIREBASE_SETUP_FOR_DEVELOPERS.md`](./FIREBASE_SETUP_FOR_DEVELOPERS.md)
   - Copy `src/config/firebase.template.js` to `src/config/firebase.js`
   - Add your actual Firebase configuration values
   - Optionally set up sample data with `npm run init-firebase`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.js       # Custom button component
│   ├── Card.js         # Card layout component
│   ├── Input.js        # Form input component
│   └── __tests__/      # Component tests
├── config/
│   ├── firebase.js          # Firebase config (create from template)
│   └── firebase.template.js # Firebase config template
├── contexts/
│   ├── AuthContext.js  # Authentication context
│   └── __tests__/      # Context tests
├── navigation/
│   └── AppNavigator.js # Navigation configuration
├── screens/            # App screens
│   ├── AuthScreen.js
│   ├── DashboardScreen.js
│   ├── QuizScreen.js
│   ├── ArticlesScreen.js
│   ├── ArticleDetailScreen.js
│   ├── ExerciseTrackerScreen.js
│   └── AdminScreen.js
├── utils/
│   ├── quizUtils.js    # Quiz utility functions
│   └── __tests__/      # Utility tests
└── __tests__/          # Integration tests
```

## Firebase Collections

### Users
```javascript
{
  uid: string,
  email: string,
  isAdmin: boolean,
  createdAt: timestamp,
  lastQuizTaken: timestamp,
  currentRecommendation: string,
  quizAnswers: object
}
```

### Quiz Questions
```javascript
{
  question: string,
  options: string[],
  order: number,
  createdAt: timestamp
}
```

### Recommendation Mappings
```javascript
{
  minScore: number,
  maxScore: number,
  recommendation: string,
  createdAt: timestamp
}
```

### Articles
```javascript
{
  title: string,
  excerpt: string,
  content: string,
  imageUrl: string (optional),
  videoUrl: string (optional),
  createdAt: timestamp
}
```

### Exercises
```javascript
{
  userId: string,
  exerciseName: string,
  duration: string,
  createdAt: timestamp
}
```

## Admin Setup

To set up admin access:

1. Create a user account through the app
2. In Firebase Console, go to Firestore Database
3. Find the user document in the `users` collection
4. Set `isAdmin: true` for the user

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode

## Configuration

### Theme Customization

The app uses a configurable theme system. Update `nativewind.config.js` to customize colors, fonts, and other design tokens:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Customize primary colors
      },
      secondary: {
        // Customize secondary colors
      }
    }
  }
}
```

### Firebase Configuration

**⚠️ SECURITY NOTICE**: Firebase configuration files are excluded from git for security.

To set up Firebase:
1. Copy the template: `cp src/config/firebase.template.js src/config/firebase.js`
2. Update with your actual Firebase project settings
3. See [`FIREBASE_SETUP_FOR_DEVELOPERS.md`](./FIREBASE_SETUP_FOR_DEVELOPERS.md) for detailed instructions

## Deployment

### Expo Build

1. **Configure app.json** with your app details
2. **Build for production**:
   ```bash
   expo build:android
   expo build:ios
   ```

### Firebase Deployment

1. **Deploy Firestore rules**:
   ```bash
   firebase deploy --only firestore:rules
   ```

2. **Deploy Firebase functions** (if using):
   ```bash
   firebase deploy --only functions
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Changelog

### v1.0.0
- Initial release
- Dynamic quiz system
- Exercise tracking
- Admin panel
- Article management
- Firebase integration
- Comprehensive testing suite
