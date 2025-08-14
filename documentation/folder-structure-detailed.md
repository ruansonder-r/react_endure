# Detailed Folder Structure Reference

This document provides a comprehensive breakdown of every folder and significant file in the Endure Fitness App.

## Root Level Files

### `App.js`
**Purpose**: Main application entry point
**What it does**: 
- Wraps the entire app with authentication context
- Sets up the status bar styling
- Provides error boundary for the entire application
- Renders the main navigator component

### `package.json`
**Purpose**: Node.js project configuration and dependencies
**Contains**:
- Project metadata (name, version)
- All dependencies (React Native, Firebase, etc.)
- NPM scripts for development, testing, and building
- Jest testing configuration

### `app.json`
**Purpose**: Expo application configuration
**Contains**:
- App name, version, and description
- Platform-specific settings (iOS/Android)
- Asset configurations (icons, splash screens)
- Build settings and permissions

## Configuration Files

### `babel.config.js`
**Purpose**: JavaScript transpilation configuration
**Why needed**: Converts modern JavaScript/JSX to compatible code for mobile devices

### `metro.config.js`
**Purpose**: Metro bundler configuration (React Native's build tool)
**Why needed**: Optimizes how JavaScript files are bundled for the app

### `tailwind.config.js` & `nativewind.config.js`
**Purpose**: Styling framework configuration
**Why needed**: Defines custom colors, fonts, and design tokens for the app

### `jest.setup.js`
**Purpose**: Testing framework setup
**Why needed**: Configures test environment and mocking for React Native components

## Source Code Structure (`/src`)

### `/src/components` - Reusable UI Components

**Purpose**: Small, reusable pieces of user interface that can be used across multiple screens

#### Key Files:
- **`Button.js`**: Custom button component with consistent styling and behavior
- **`Card.js`**: Container component for displaying content in card layouts
- **`Input.js`**: Form input component with validation and styling
- **`LoadingSpinner.js`**: Loading indicator component
- **`BentoBoxLayout.js`**: Grid layout component for dashboard items
- **`FlipCard.js`**: Animated card component that flips to show different content
- **`GlassyButton.js`**: Modern button with glass-morphism effect
- **`QuizSegment.js`**: Component for displaying quiz questions and answers

#### `__tests__/` Subfolder:
Contains unit tests for components to ensure they work correctly

**Non-React Analogy**: Think of components like custom HTML elements. Instead of using basic `<button>`, you create a `<Button>` that has your app's specific styling and behavior.

### `/src/screens` - Full-Screen Views

**Purpose**: Complete pages that users navigate between

#### Key Files:
- **`AuthScreen.js`**: Login and registration screen
- **`DashboardScreen.js`**: Main home screen after login
- **`QuizScreen.js`**: Fitness assessment quiz interface
- **`ArticlesScreen.js`**: List of fitness articles
- **`ArticleDetailScreen.js`**: Individual article reading view
- **`ExerciseTrackerScreen.js`**: Workout logging interface
- **`ExerciseListScreen.js`**: Browse available exercises
- **`ExerciseDetailScreen.js`**: Detailed exercise instructions
- **`AdminScreen.js`**: Admin panel for content management
- **`ComponentDemoScreen.js`**: Developer tool for testing UI components

**Non-React Analogy**: Screens are like individual web pages in a website, but for mobile apps.

### `/src/navigation` - Screen Routing

#### `AppNavigator.js`
**Purpose**: Defines how users move between screens
**Contains**:
- Stack navigator configuration
- Authentication-based routing (different screens for logged in vs logged out users)
- Screen headers and styling
- Admin-only screen protection

**Non-React Analogy**: Like a sitemap or menu system that controls which "pages" users can access and how they get there.

### `/src/contexts` - Global State Management

#### `AuthContext.js`
**Purpose**: Manages user authentication state across the entire app
**Provides**:
- Current user information
- Login/logout functions
- Admin status checking
- Authentication state loading indicators

#### `__tests__/` Subfolder:
Contains tests for context providers

**Non-React Analogy**: Like global variables that any part of your app can read and modify, but with automatic UI updates when they change.

### `/src/utils` - Helper Functions and Business Logic

#### `quizUtils.js`
**Purpose**: Quiz-related calculations and logic
**Contains**:
- Quiz scoring algorithms
- Question randomization
- Recommendation mapping logic

#### `seedData.js`
**Purpose**: Sample data for testing and development
**Contains**:
- Sample quiz questions
- Sample articles
- Sample exercises
- Functions to populate Firebase with test data

#### `__tests__/` Subfolder:
Contains tests for utility functions

**Non-React Analogy**: Like a toolbox of helper functions that do specific calculations or data processing tasks.

### `/src/config` - Application Configuration

#### `firebase.template.js`
**Purpose**: Template for Firebase configuration
**Why a template**: Contains placeholder values for security - developers copy this and add real API keys

#### `firebase.js` (Not in repo)
**Purpose**: Actual Firebase configuration with real API keys
**Why not in repo**: Contains sensitive information that shouldn't be shared publicly

### `/src/data` - Static Data

#### `sampleExercises.js`
**Purpose**: Static exercise data for the app
**Contains**: Predefined exercises with instructions, difficulty levels, and categories

## Scripts Folder (`/scripts`)

### `init-firebase.template.js`
**Purpose**: Template for setting up Firebase project with initial data
**Usage**: Developers copy and customize this to set up their own Firebase instance

### `seed-firebase.js`
**Purpose**: Populates Firebase database with sample data
**Usage**: Run with `npm run seed-firebase` to add test data

### `browser-seed.js`
**Purpose**: Alternative seeding script for web-based Firebase management
**Usage**: For developers who prefer web interface over command line

### `manual-seed-guide.md`
**Purpose**: Step-by-step instructions for manually adding data to Firebase
**Usage**: Fallback option if automated scripts don't work

## Assets Folder (`/assets`)

### Image Files
- **`icon.png/svg`**: App icon for home screen
- **`adaptive-icon.png`**: Android adaptive icon
- **`splash.png/svg`**: Loading screen image
- **`favicon.png/svg`**: Web version icon

**Purpose**: Visual assets that represent the app on devices and in stores

## Testing Infrastructure

### `__mocks__/`
**Purpose**: Mock implementations for testing
**Contains**: Fake versions of external dependencies for testing

### Test Files (`__tests__/` folders)
**Purpose**: Automated tests to ensure code works correctly
**Types**:
- Unit tests (individual functions)
- Component tests (UI components)
- Integration tests (multiple parts working together)

## Firebase Configuration Files

### `firebase.json`
**Purpose**: Firebase project configuration
**Contains**: Deployment settings, hosting rules, database configuration

### `firestore.rules`
**Purpose**: Database security rules
**Contains**: Rules that control who can read/write data in the database

### `firestore.indexes.json`
**Purpose**: Database query optimization
**Contains**: Index definitions for efficient database queries

## Documentation Folder (`/documentation`)

This folder contains all developer documentation including this file. It's organized to help new developers understand and work with the codebase effectively.

## Understanding the Organization

### By Functionality
- **UI**: `components/` and `screens/`
- **Logic**: `utils/` and `contexts/`
- **Configuration**: `config/` and root-level config files
- **Data**: `data/` and Firebase-related files

### By Development Phase
- **Development**: `src/` for active development
- **Testing**: `__tests__/` folders and test configuration
- **Deployment**: `scripts/` and Firebase configuration
- **Documentation**: `documentation/` for knowledge sharing

### By User Type
- **End Users**: Interact with `screens/` and `components/`
- **Developers**: Work primarily in `src/`
- **Administrators**: Use `AdminScreen.js` and Firebase console
- **DevOps**: Use `scripts/` and configuration files

This organization follows React Native and JavaScript ecosystem conventions, making it easier for experienced developers to navigate and for new developers to learn standard patterns.
