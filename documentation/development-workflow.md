# Development Workflow

This document provides practical guidance for day-to-day development work on the Endure Fitness App, covering everything from environment setup to deployment best practices.

## Table of Contents

- [Development Environment Setup](#development-environment-setup)
- [Daily Development Workflow](#daily-development-workflow)
- [Common Development Tasks](#common-development-tasks)
- [Debugging Techniques and Tools](#debugging-techniques-and-tools)
- [Testing Workflow](#testing-workflow)
- [Build and Deployment](#build-and-deployment)
- [Version Control Best Practices](#version-control-best-practices)
- [Code Review Guidelines](#code-review-guidelines)
- [Performance Monitoring](#performance-monitoring)

## Development Environment Setup

### Prerequisites

Ensure you have the following installed on your development machine:

```bash
# Required tools
Node.js >= 16.0.0
npm >= 8.0.0 (or yarn >= 1.22.0)
Git >= 2.30.0
```

### Platform-Specific Requirements

#### macOS (for iOS development)
```bash
# Install Xcode from App Store
xcode-select --install

# Install iOS Simulator
# Open Xcode > Preferences > Components > iOS Simulator
```

#### Windows/Linux/macOS (for Android development)
```bash
# Install Android Studio
# Download from: https://developer.android.com/studio

# Set up Android SDK and emulator
# Configure ANDROID_HOME environment variable
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Expo CLI Setup

```bash
# Install Expo CLI globally
npm install -g @expo/cli

# Verify installation
expo --version
```

### Initial Project Setup

```bash
# 1. Clone the repository
git clone <repository-url>
cd react_endure

# 2. Install dependencies
npm install

# 3. Set up Firebase configuration
cp src/config/firebase.template.js src/config/firebase.js
# Edit firebase.js with your project credentials

# 4. Start development server
npm start
```

### IDE/Editor Setup

#### VS Code Recommended Extensions
```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "expo.vscode-expo-tools",
    "ms-vscode.vscode-json",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint"
  ]
}
```

#### VS Code Settings
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.includePackageJsonAutoImports": "on",
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

## Daily Development Workflow

### Starting Your Development Session

```bash
# 1. Update your local repository
git pull origin main

# 2. Install any new dependencies
npm install

# 3. Start the development server
npm start

# 4. Launch your preferred development platform
# Press 'i' for iOS simulator
# Press 'a' for Android emulator
# Scan QR code for physical device
```

### Standard Development Cycle

#### 1. Feature Development Flow

```bash
# Create feature branch
git checkout -b feature/new-exercise-tracker

# Make your changes
# Edit files in src/

# Test changes locally
npm start
# Test on simulator/device

# Run test suite
npm test

# Commit changes
git add .
git commit -m "feat: add exercise tracking functionality"

# Push to remote
git push origin feature/new-exercise-tracker
```

#### 2. Bug Fix Flow

```bash
# Create bugfix branch
git checkout -b bugfix/quiz-scoring-issue

# Identify and fix the bug
# Edit relevant files

# Test the fix
npm test -- --testNamePattern="quiz"

# Verify fix on device
npm start

# Commit and push
git add .
git commit -m "fix: correct quiz scoring calculation"
git push origin bugfix/quiz-scoring-issue
```

### Available Scripts

```bash
# Development
npm start                    # Start Expo development server
npm run android             # Launch on Android emulator
npm run ios                 # Launch on iOS simulator
npm run web                 # Launch in web browser

# Testing
npm test                    # Run all tests
npm run test:watch          # Run tests in watch mode

# Firebase
npm run init-firebase       # Initialize Firebase with sample data
npm run seed-firebase       # Seed Firebase with sample data
npm run firebase:login      # Login to Firebase CLI
npm run firebase:deploy     # Deploy Firebase configuration

# Utility
npm run firebase-cli        # Access Firebase CLI commands
```

## Common Development Tasks

### Adding a New Screen

1. **Create the Screen Component**
```javascript
// src/screens/NewScreen.js
import React from 'react';
import { View, Text } from 'react-native';

const NewScreen = () => {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-lg">New Screen</Text>
    </View>
  );
};

export default NewScreen;
```

2. **Add Navigation Route**
```javascript
// src/navigation/AppNavigator.js
import NewScreen from '../screens/NewScreen';

// Add to the Stack.Navigator
<Stack.Screen 
  name="NewScreen" 
  component={NewScreen}
  options={{ title: 'New Screen' }}
/>
```

3. **Add Navigation Links**
```javascript
// In any screen where you want to navigate
import { useNavigation } from '@react-navigation/native';

const SomeScreen = () => {
  const navigation = useNavigation();
  
  const handleNavigate = () => {
    navigation.navigate('NewScreen');
  };
  
  return (
    <Button title="Go to New Screen" onPress={handleNavigate} />
  );
};
```

### Creating a New Component

1. **Create Component File**
```javascript
// src/components/NewComponent.js
import React from 'react';
import { View, Text } from 'react-native';

const NewComponent = ({ title, onPress }) => {
  return (
    <View className="p-4 bg-white rounded-lg">
      <Text className="text-lg font-semibold">{title}</Text>
    </View>
  );
};

export default NewComponent;
```

2. **Create Component Test**
```javascript
// src/components/__tests__/NewComponent.test.js
import React from 'react';
import { render } from '@testing-library/react-native';
import NewComponent from '../NewComponent';

describe('NewComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <NewComponent title="Test Title" />
    );
    
    expect(getByText('Test Title')).toBeTruthy();
  });
});
```

3. **Use Component in Screens**
```javascript
// src/screens/SomeScreen.js
import NewComponent from '../components/NewComponent';

const SomeScreen = () => {
  return (
    <View>
      <NewComponent title="Hello World" />
    </View>
  );
};
```

### Adding Firebase Integration

1. **Create Firestore Collection**
```javascript
// In Firebase Console or through code
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

const addNewData = async (data) => {
  try {
    const docRef = await addDoc(collection(db, 'newCollection'), {
      ...data,
      createdAt: new Date()
    });
    console.log('Document written with ID: ', docRef.id);
  } catch (error) {
    console.error('Error adding document: ', error);
  }
};
```

2. **Fetch Data in Screen**
```javascript
// src/screens/DataScreen.js
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

const DataScreen = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'newCollection'));
        const dataList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setData(dataList);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <DataItem item={item} />}
      keyExtractor={item => item.id}
    />
  );
};
```

### Updating Styling

1. **Using NativeWind Classes**
```javascript
// Modern utility-first approach
<View className="flex-1 bg-gray-50 p-4">
  <Text className="text-2xl font-bold text-primary-600 mb-4">
    Title
  </Text>
  <View className="bg-white rounded-lg p-6 shadow-lg">
    Content
  </View>
</View>
```

2. **Custom StyleSheet (when needed)**
```javascript
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  customStyle: {
    // Complex styles that can't be achieved with NativeWind
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  }
});

<View style={styles.customStyle} className="bg-white rounded-lg">
```

3. **Updating Theme Colors**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f8f6',
          // ... add your custom colors
          600: '#34495E',
        }
      }
    }
  }
};
```

## Debugging Techniques and Tools

### React Native Debugger

#### Installation and Setup
```bash
# Install React Native Debugger
# Download from: https://github.com/jhen0409/react-native-debugger/releases

# For macOS with Homebrew
brew install --cask react-native-debugger
```

#### Using the Debugger
1. Start your development server: `npm start`
2. Open React Native Debugger
3. In your app, shake device or press `Cmd+D` (iOS) / `Ctrl+M` (Android)
4. Select "Debug with Chrome" or "Open Debugger"

### Expo DevTools

#### Built-in Development Features
```bash
# In Expo development server terminal
# Press 'd' to open developer menu
# Press 'r' to reload
# Press 'm' to toggle element inspector
```

#### Network Inspection
- Use Expo DevTools to monitor network requests
- View API calls to Firebase
- Debug authentication flows

### Console Debugging

#### Effective Console Logging
```javascript
// Basic logging
console.log('User data:', user);

// Structured logging
console.group('Authentication Flow');
console.log('User attempting login:', email);
console.log('Auth state:', authState);
console.groupEnd();

// Conditional logging
if (__DEV__) {
  console.log('Development only message');
}

// Error logging
console.error('Authentication failed:', error);
console.warn('Deprecated API usage detected');
```

#### Advanced Debugging Patterns
```javascript
// Debug React Hooks
useEffect(() => {
  console.log('Component mounted/updated');
  console.log('Current state:', { user, loading, error });
}, [user, loading, error]);

// Debug async operations
const fetchData = async () => {
  console.log('Starting data fetch...');
  try {
    const result = await apiCall();
    console.log('Data fetched successfully:', result);
    return result;
  } catch (error) {
    console.error('Data fetch failed:', error);
    throw error;
  }
};
```

### Firebase Debugging

#### Firestore Debug Mode
```javascript
// Enable Firestore debug logging
import { enableNetwork, disableNetwork } from 'firebase/firestore';

// In development, enable detailed logging
if (__DEV__) {
  // Enable verbose logging
  firebase.firestore.setLogLevel('debug');
}
```

#### Authentication Debugging
```javascript
// Debug auth state changes
onAuthStateChanged(auth, (user) => {
  if (__DEV__) {
    console.log('Auth state changed:', {
      uid: user?.uid,
      email: user?.email,
      emailVerified: user?.emailVerified,
      isAnonymous: user?.isAnonymous
    });
  }
});
```

### Performance Debugging

#### React Native Performance Monitor
```javascript
// Enable performance monitoring in development
import { Performance } from 'react-native';

if (__DEV__) {
  // Monitor component render times
  const startTime = Performance.now();
  // ... component render logic
  const endTime = Performance.now();
  console.log(`Component rendered in ${endTime - startTime} ms`);
}
```

#### Memory Leak Detection
```javascript
// Monitor memory usage patterns
useEffect(() => {
  const interval = setInterval(() => {
    if (__DEV__) {
      console.log('Memory check - Component still mounted');
    }
  }, 5000);

  return () => {
    clearInterval(interval);
    if (__DEV__) {
      console.log('Component unmounted - interval cleared');
    }
  };
}, []);
```

## Testing Workflow

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (recommended for development)
npm run test:watch

# Run specific test file
npm test Button.test.js

# Run tests matching pattern
npm test -- --testNamePattern="auth"

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

#### Component Testing
```javascript
// src/components/__tests__/Button.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Button from '../Button';

describe('Button Component', () => {
  it('renders with correct title', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={() => {}} />
    );
    
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const mockOnPress = jest.fn();
    const { getByRole } = render(
      <Button title="Test" onPress={mockOnPress} />
    );
    
    fireEvent.press(getByRole('button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    const { getByTestId } = render(
      <Button title="Test" loading={true} onPress={() => {}} />
    );
    
    expect(getByTestId('activity-indicator')).toBeTruthy();
  });
});
```

#### Utility Function Testing
```javascript
// src/utils/__tests__/quizUtils.test.js
import { calculateQuizScore, generateRecommendation } from '../quizUtils';

describe('Quiz Utils', () => {
  describe('calculateQuizScore', () => {
    it('calculates correct score for valid answers', () => {
      const answers = {
        'q1': 'Beginner',
        'q2': 'Low',
        'q3': 'Sedentary'
      };
      
      const score = calculateQuizScore(answers);
      expect(score).toBe(3);
    });

    it('handles empty answers', () => {
      const score = calculateQuizScore({});
      expect(score).toBe(0);
    });
  });

  describe('generateRecommendation', () => {
    it('returns correct recommendation for score', () => {
      const recommendation = generateRecommendation(5);
      expect(recommendation).toBe('Beginner Workout Plan');
    });
  });
});
```

## Build and Deployment

### Development Builds

```bash
# Create development build for testing
expo build:android --type app-bundle
expo build:ios --type simulator

# Install on device
expo install
```

### Production Builds

#### Android Production Build
```bash
# Build Android App Bundle (recommended)
expo build:android --type app-bundle

# Build APK (for testing)
expo build:android --type apk
```

#### iOS Production Build
```bash
# Build for App Store
expo build:ios --type archive

# Build for TestFlight
expo build:ios --type simulator
```

### Firebase Deployment

#### Deploy Firestore Rules
```bash
# Test rules locally
firebase emulators:start --only firestore

# Deploy rules to production
firebase deploy --only firestore:rules
```

## Version Control Best Practices

### Git Workflow

#### Branch Naming Convention
```bash
# Feature branches
feature/user-authentication
feature/exercise-tracking

# Bug fix branches
bugfix/quiz-scoring-error
bugfix/navigation-crash

# Hotfix branches
hotfix/critical-auth-issue
```

#### Commit Message Format
```bash
# Format: type(scope): description
feat(auth): add password reset functionality
fix(quiz): correct scoring calculation logic
docs(readme): update installation instructions
test(components): add Button component tests
```

### Code Review Process

#### Pre-Review Checklist
- [ ] All tests pass (`npm test`)
- [ ] Code follows project conventions
- [ ] No console.log statements in production code
- [ ] Firebase security rules updated if needed
- [ ] Documentation updated for new features

## Performance Monitoring

### Development Performance

#### Bundle Size Analysis
```bash
# Analyze bundle size
expo export
du -sh dist/

# Use React Native Bundle Analyzer
npx react-native-bundle-visualizer
```

#### Memory Monitoring
```javascript
// Monitor component memory usage
const ComponentWithMemoryMonitoring = () => {
  useEffect(() => {
    const startMemory = performance.memory?.usedJSHeapSize;
    
    return () => {
      const endMemory = performance.memory?.usedJSHeapSize;
      if (__DEV__ && startMemory && endMemory) {
        console.log(`Memory delta: ${endMemory - startMemory} bytes`);
      }
    };
  }, []);
};
```

### Production Monitoring

#### Firebase Performance Monitoring
```javascript
// Enable performance monitoring
import { getPerformance } from 'firebase/performance';

const perf = getPerformance(app);

// Custom traces
const trace = perf.trace('screen_load_time');
trace.start();
// ... screen loading logic
trace.stop();
```

### Optimization Strategies

#### React Native Performance
```javascript
// Use FlatList for large datasets
<FlatList
  data={items}
  renderItem={({ item }) => <Item item={item} />}
  getItemLayout={(data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={10}
/>

// Memoize expensive components
const ExpensiveComponent = React.memo(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(item => processItem(item));
  }, [data]);

  return <View>{/* Render processed data */}</View>;
});
```

#### Firebase Optimization
```javascript
// Optimize Firestore queries
const optimizedQuery = query(
  collection(db, 'articles'),
  where('published', '==', true),
  orderBy('createdAt', 'desc'),
  limit(10)
);

// Use pagination
const loadMoreArticles = async (lastDoc) => {
  const nextQuery = query(
    collection(db, 'articles'),
    orderBy('createdAt', 'desc'),
    startAfter(lastDoc),
    limit(10)
  );
  
  const snapshot = await getDocs(nextQuery);
  return snapshot.docs;
};
```

This comprehensive development workflow guide provides developers with all the tools and processes needed for effective day-to-day development on the Endure Fitness App.
