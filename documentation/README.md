# Endure Fitness App - Developer Documentation

This is the master documentation index for the Endure Fitness App. This documentation is designed for developers who are skilled in general programming but may be new to React Native, JavaScript, or mobile app development.

## Quick Start for New Developers

If you're taking over this project and are new to React/React Native:

1. **Start Here**: Read this entire document first
2. **Setup**: Follow the setup instructions in the main [README.md](../README.md)
3. **Architecture**: Read [architecture-overview.md](./architecture-overview.md)
4. **Components**: Study [components-guide.md](./components-guide.md)
5. **State Management**: Understand [state-and-data-flow.md](./state-and-data-flow.md)

## What is This App?

**Endure Fitness** is a cross-platform mobile fitness application built with React Native and Expo. Think of it as a comprehensive fitness companion that helps users:

- Take a personalized fitness assessment quiz
- Get customized workout recommendations based on their quiz results
- Track their exercise sessions and progress
- Read fitness articles and educational content
- Access an admin panel for content management (if they're an administrator)

### Key Business Features

1. **Fitness Assessment Quiz**: Users take a multi-question quiz about their fitness level, goals, and preferences
2. **Personalized Recommendations**: Based on quiz scores, users get tailored fitness plans
3. **Exercise Tracking**: Users can log workouts with duration and notes
4. **Article Library**: Educational fitness content with images and videos
5. **Admin Management**: Administrators can manage quiz questions, articles, and view user data

### Technical Overview

This is a **React Native** app (mobile-first) that runs on both iOS and Android. It's built using:

- **Expo**: A platform that simplifies React Native development
- **Firebase**: Google's backend service for authentication, database, and hosting
- **NativeWind**: Tailwind CSS styling for React Native
- **React Navigation**: Screen navigation and routing

## Project Architecture at a Glance

```
react_endure/
├── App.js                    # Main app entry point
├── src/                      # All application source code
│   ├── components/           # Reusable UI pieces (buttons, cards, inputs)
│   ├── screens/             # Full-screen views (login, dashboard, quiz)
│   ├── navigation/          # Screen routing and navigation logic
│   ├── contexts/            # Global state management (authentication)
│   ├── utils/               # Helper functions and utilities
│   ├── config/              # App configuration (Firebase settings)
│   └── data/                # Static data and sample content
├── documentation/           # This folder - all developer docs
├── scripts/                 # Automation scripts (database seeding)
├── assets/                  # Images, icons, splash screens
└── Configuration files      # Package.json, babel, tailwind, etc.
```

## Understanding the Folder Structure

### `/src` - Main Application Code

This is where all the app logic lives. Think of it as the "business logic" of your application.

### `/src/components` - Reusable UI Building Blocks
**Purpose**: Small, reusable pieces of user interface
**What's in it**: Buttons, input fields, cards, loading spinners
**Think of it as**: LEGO blocks that you combine to build screens
**Example**: A `Button.js` component that you can use on any screen

### `/src/screens` - Full-Screen Views
**Purpose**: Complete pages/views that users see
**What's in it**: Login screen, dashboard, quiz screen, admin panel
**Think of it as**: The actual "pages" of your mobile app
**Example**: `DashboardScreen.js` shows the main home screen after login

### `/src/navigation` - Screen Routing
**Purpose**: Controls how users move between screens
**What's in it**: Navigation configuration and routing logic
**Think of it as**: The "menu system" or "sitemap" of your app
**Example**: Defines that tapping "Quiz" button goes to the quiz screen

### `/src/contexts` - Global State Management
**Purpose**: Shares data across the entire app
**What's in it**: Authentication status, user information
**Think of it as**: Global variables that any part of the app can access
**Example**: User login status is available everywhere in the app

### `/src/utils` - Helper Functions
**Purpose**: Shared utility functions and business logic
**What's in it**: Quiz scoring, data formatting, calculations
**Think of it as**: Your toolbox of helper functions
**Example**: Functions to calculate quiz scores or format dates

### `/src/config` - App Configuration
**Purpose**: Settings and external service connections
**What's in it**: Firebase connection settings, API keys
**Think of it as**: The "settings file" for external services
**Important**: Contains sensitive data (API keys) - kept secure

## Data Flow and Architecture Patterns

### How Data Moves Through the App

1. **Firebase Database** (Cloud) ↔ **Screens** (Local)
2. **User Actions** → **State Updates** → **UI Re-render**
3. **Authentication Context** → **All Screens** (Global Access)

### Key Concepts for Non-React Developers

**Components**: Think of these as custom HTML elements. A `<Button>` component is like creating your own `<button>` tag with custom styling and behavior.

**State**: Variables that can change and automatically update the UI when they do. Like having a counter that updates the display every time it changes.

**Props**: Parameters passed to components. Like function arguments, but for UI components.

**Context**: A way to share data globally across all components without passing it down manually through each level.

**Hooks**: Special functions that let components "hook into" React features like state and lifecycle events.

## Key Dependencies Explained

### Core Framework
- **React Native**: Framework for building mobile apps using JavaScript
- **Expo**: Development platform that simplifies React Native development
- **React Navigation**: Library for screen transitions and navigation

### Backend & Data
- **Firebase**: Google's backend service providing:
  - Authentication (user login/signup)
  - Firestore (database for storing user data, articles, quiz questions)
  - Storage (for images and media files)

### Styling & UI
- **NativeWind**: Tailwind CSS for React Native (utility-first CSS framework)
- **React Native Reanimated**: Advanced animations and transitions

### Development & Testing
- **Jest**: Testing framework for unit tests
- **Expo CLI**: Command-line tools for development and building

## Common Development Tasks

### Adding a New Screen
1. Create a new file in `/src/screens/`
2. Add navigation route in `/src/navigation/AppNavigator.js`
3. Add any new components needed in `/src/components/`

### Modifying User Interface
1. Edit existing components in `/src/components/`
2. Update screen layouts in `/src/screens/`
3. Modify styling using NativeWind classes

### Adding New Data/Features
1. Update Firebase database structure
2. Modify data models in utility functions
3. Update relevant screens and components

### Testing Changes
1. Run `npm test` for unit tests
2. Use Expo development server (`npm start`) for live testing
3. Test on both iOS and Android simulators

## Important Files to Know

### Essential Configuration
- `App.js` - Main app entry point, wraps everything
- `package.json` - Dependencies and scripts
- `app.json` - Expo/app configuration
- `firebase.json` - Firebase project settings

### Key Source Files
- `src/navigation/AppNavigator.js` - Defines all app screens and navigation
- `src/contexts/AuthContext.js` - Manages user authentication globally
- `src/utils/quizUtils.js` - Quiz logic and scoring calculations

### Development Tools
- `babel.config.js` - JavaScript transpilation settings
- `tailwind.config.js` - Styling configuration
- `jest.setup.js` - Testing environment setup

## Security Considerations

### Firebase Configuration
- **IMPORTANT**: Firebase config files contain sensitive API keys
- Never commit `src/config/firebase.js` to version control
- Use the template file (`firebase.template.js`) as a starting point
- Follow setup guide in `FIREBASE_SETUP_FOR_DEVELOPERS.md`

### User Data
- User authentication handled by Firebase Auth
- User data stored in Firestore with proper security rules
- Admin access controlled by `isAdmin` field in user documents

## Development Workflow

### Daily Development
1. Start development server: `npm start`
2. Make changes to source files
3. Test changes in Expo app or simulator
4. Run tests: `npm test`
5. Commit changes to version control

### Major Changes
1. Plan changes using the existing architecture
2. Create new components/screens as needed
3. Update navigation if adding new screens
4. Add tests for new functionality
5. Update documentation

## Getting Help

### Learning Resources
- **React Native Docs**: https://reactnative.dev/docs/getting-started
- **Expo Docs**: https://docs.expo.dev/
- **Firebase Docs**: https://firebase.google.com/docs
- **NativeWind Docs**: https://www.nativewind.dev/

### Debugging
- Use `console.log()` for basic debugging
- React Native Debugger for advanced debugging
- Expo DevTools for network requests and performance
- Firebase Console for backend data inspection

## Next Steps

After reading this overview:

1. **Set up the development environment** following the main README
2. **Read the detailed architecture guide** (coming in future documentation)
3. **Explore the components documentation** to understand the UI building blocks
4. **Study the state management guide** to understand data flow
5. **Review the Firebase integration** to understand the backend

Remember: This app follows standard React Native patterns and best practices. Once you understand these patterns, you'll be able to work effectively with this codebase and similar React Native projects.
