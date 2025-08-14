# Testing Guide

This comprehensive guide covers the testing strategy, tools, and best practices used in the Endure Fitness App to ensure code quality, reliability, and maintainability.

## Table of Contents

- [Testing Philosophy](#testing-philosophy)
- [Testing Strategy](#testing-strategy)
- [Jest Configuration](#jest-configuration)
- [Component Testing](#component-testing)
- [Unit Testing](#unit-testing)
- [Integration Testing](#integration-testing)
- [Firebase Testing and Mocking](#firebase-testing-and-mocking)
- [Test Data Management](#test-data-management)
- [Continuous Integration](#continuous-integration)
- [Testing Best Practices](#testing-best-practices)

## Testing Philosophy

### Our Testing Approach

The Endure Fitness App follows a **pragmatic testing philosophy** focused on:

- **Confidence over Coverage**: Tests should give confidence that the app works correctly
- **User-Centric Testing**: Test behavior that users actually experience
- **Maintainable Tests**: Tests should be easy to read, write, and maintain
- **Fast Feedback**: Quick test execution for rapid development cycles

### Testing Pyramid

```
    /\
   /  \      E2E Tests (Manual/Automated)
  /____\     Focus: Critical user journeys
 /      \    
/        \   Integration Tests  
\________/    Focus: Component interactions, API calls
\        /
 \      /     Unit Tests
  \____/      Focus: Business logic, pure functions
   \\//
    \/        Static Tests (Linting, TypeScript)
```

### Test Types by Coverage

- **Unit Tests (70%)**: Individual functions, components, utilities
- **Integration Tests (20%)**: Screen flows, Firebase interactions
- **End-to-End Tests (10%)**: Critical user journeys (manual testing)

## Testing Strategy

### What We Test

#### ✅ Unit Tests
- **Utility Functions**: Quiz calculations, data transformations
- **Component Logic**: Button states, form validation
- **Business Logic**: Recommendation algorithms, scoring systems

#### ✅ Integration Tests
- **Context Providers**: Authentication flow, state management
- **Screen Interactions**: Navigation, form submissions
- **Firebase Integration**: Data fetching, user management

#### ✅ Manual Testing
- **User Journeys**: Complete signup → quiz → recommendations flow
- **Platform Testing**: iOS and Android specific behaviors
- **Performance**: App responsiveness, memory usage

### What We Don't Test

#### ❌ Implementation Details
- Internal component state that doesn't affect behavior
- CSS/styling that doesn't impact functionality
- Third-party library internals

#### ❌ Already Tested Externally
- React Native core functionality
- Firebase SDK methods
- Expo platform features

## Jest Configuration

### Configuration Overview

Our Jest setup is configured in `package.json` with the following key settings:

```json
{
  "jest": {
    "preset": "jest-expo",
    "transformIgnorePatterns": [
      "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)"
    ],
    "moduleNameMapping": {
      "^nativewind$": "<rootDir>/__mocks__/nativewind.js"
    },
    "setupFiles": [
      "<rootDir>/jest.setup.js"
    ],
    "silent": false,
    "verbose": false
  }
}
```

### Global Test Setup

The `jest.setup.js` file provides global mocks and configuration:

```javascript
// Key global mocks
jest.mock('nativewind', () => ({ /* NativeWind mock */ }));
jest.mock('./src/config/firebase', () => ({ /* Firebase mock */ }));
jest.mock('@react-navigation/native', () => ({ /* Navigation mock */ }));

// Suppress development warnings
global.console = {
  ...console,
  warn: jest.fn((message) => {
    if (message.includes('react-native-reanimated')) return;
    console.warn.originalWarn?.(message);
  }),
};
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (development)
npm run test:watch

# Run specific test file
npm test Button.test.js

# Run tests matching pattern
npm test -- --testNamePattern="auth"

# Run tests with coverage report
npm test -- --coverage

# Run tests for specific directory
npm test src/components

# Debug tests
npm test -- --verbose --no-cache
```

## Component Testing

### React Native Testing Library

We use **React Native Testing Library** for component testing, which provides utilities for testing React Native components in a way that resembles how users interact with the app.

#### Core Testing Utilities

```javascript
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native';

// Primary utilities
render()     // Render component for testing
fireEvent    // Simulate user interactions
waitFor()    // Wait for async operations
screen       // Query rendered elements
cleanup()    // Clean up after tests
```

#### Basic Component Test Structure

```javascript
// src/components/__tests__/ComponentName.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ComponentName from '../ComponentName';

describe('ComponentName', () => {
  // Reset mocks between tests
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with required props', () => {
    const { getByText } = render(
      <ComponentName title="Test Title" />
    );
    
    expect(getByText('Test Title')).toBeTruthy();
  });

  it('handles user interactions', () => {
    const mockCallback = jest.fn();
    const { getByText } = render(
      <ComponentName title="Test" onPress={mockCallback} />
    );
    
    fireEvent.press(getByText('Test'));
    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
```

### Button Component Testing

Let's examine our comprehensive Button component tests:

```javascript
// src/components/__tests__/Button.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Button from '../Button';

describe('Button Component', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test basic rendering
  it('renders correctly with default props', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  // Test user interactions
  it('calls onPress when pressed', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  // Test variant props
  it('renders with different variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'danger'];
    
    variants.forEach(variant => {
      const { getByText } = render(
        <Button title="Test" onPress={mockOnPress} variant={variant} />
      );
      expect(getByText('Test')).toBeTruthy();
    });
  });

  // Test loading state
  it('shows loading state and disables interaction', () => {
    const { getByTestId } = render(
      <Button title="Test" onPress={mockOnPress} loading={true} />
    );

    // Loading indicator should be present
    expect(getByTestId('activity-indicator')).toBeTruthy();
    
    // Button should not be pressable when loading
    fireEvent.press(getByTestId('activity-indicator').parent);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  // Test disabled state
  it('is disabled when disabled prop is true', () => {
    const { getByText } = render(
      <Button title="Test" onPress={mockOnPress} disabled={true} />
    );

    fireEvent.press(getByText('Test'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });
});
```

### Input Component Testing

Testing form components requires special attention to user input and validation:

```javascript
// src/components/__tests__/Input.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Input from '../Input';

describe('Input Component', () => {
  it('renders with placeholder text', () => {
    const { getByPlaceholderText } = render(
      <Input placeholder="Enter email" />
    );
    
    expect(getByPlaceholderText('Enter email')).toBeTruthy();
  });

  it('handles text input changes', () => {
    const mockOnChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <Input 
        placeholder="Enter email" 
        onChangeText={mockOnChangeText} 
      />
    );

    fireEvent.changeText(getByPlaceholderText('Enter email'), 'test@example.com');
    expect(mockOnChangeText).toHaveBeenCalledWith('test@example.com');
  });

  it('shows error message when provided', () => {
    const { getByText } = render(
      <Input 
        placeholder="Enter email" 
        error="Invalid email address" 
      />
    );
    
    expect(getByText('Invalid email address')).toBeTruthy();
  });

  it('applies secure text entry for password fields', () => {
    const { getByPlaceholderText } = render(
      <Input 
        placeholder="Enter password" 
        secureTextEntry={true} 
      />
    );
    
    const input = getByPlaceholderText('Enter password');
    expect(input.props.secureTextEntry).toBe(true);
  });
});
```

### Card Component Testing

Testing layout components focuses on content rendering and styling application:

```javascript
// src/components/__tests__/Card.test.js
import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import Card from '../Card';

describe('Card Component', () => {
  it('renders children content', () => {
    const { getByText } = render(
      <Card>
        <Text>Card Content</Text>
      </Card>
    );
    
    expect(getByText('Card Content')).toBeTruthy();
  });

  it('renders with title when provided', () => {
    const { getByText } = render(
      <Card title="Card Title">
        <Text>Content</Text>
      </Card>
    );
    
    expect(getByText('Card Title')).toBeTruthy();
    expect(getByText('Content')).toBeTruthy();
  });

  it('applies custom className', () => {
    const { getByTestId } = render(
      <Card testID="custom-card" className="custom-class">
        <Text>Content</Text>
      </Card>
    );
    
    expect(getByTestId('custom-card')).toBeTruthy();
  });
});
```

### Testing Component Props and States

#### Testing Different Prop Combinations

```javascript
describe('Component Prop Variations', () => {
  it('handles all size variants', () => {
    const sizes = ['small', 'medium', 'large'];
    
    sizes.forEach(size => {
      const { getByText } = render(
        <Button title={`${size} button`} size={size} onPress={() => {}} />
      );
      expect(getByText(`${size} button`)).toBeTruthy();
    });
  });

  it('handles optional props gracefully', () => {
    // Test with minimal required props
    const { getByText } = render(
      <Button title="Minimal" onPress={() => {}} />
    );
    expect(getByText('Minimal')).toBeTruthy();

    // Test with all optional props
    const { getByText: getFullButton } = render(
      <Button 
        title="Full"
        onPress={() => {}}
        variant="secondary"
        size="large"
        disabled={false}
        loading={false}
        className="custom-class"
      />
    );
    expect(getFullButton('Full')).toBeTruthy();
  });
});
```

#### Testing Conditional Rendering

```javascript
describe('Conditional Rendering', () => {
  it('shows loading spinner when loading', () => {
    const { getByTestId, queryByText } = render(
      <Button title="Submit" loading={true} onPress={() => {}} />
    );

    expect(getByTestId('activity-indicator')).toBeTruthy();
    expect(queryByText('Submit')).toBeNull(); // Text hidden when loading
  });

  it('shows error message when error exists', () => {
    const { getByText, queryByText } = render(
      <Input error="Required field" />
    );

    expect(getByText('Required field')).toBeTruthy();
    
    // Test without error
    const { queryByText: queryNoError } = render(<Input />);
    expect(queryNoError('Required field')).toBeNull();
  });
});
```

### Advanced Component Testing Patterns

#### Testing Components with Context

```javascript
// Test components that use React Context
import { AuthProvider } from '../../contexts/AuthContext';

const renderWithAuth = (component, authValue = {}) => {
  return render(
    <AuthProvider value={authValue}>
      {component}
    </AuthProvider>
  );
};

describe('Component with Auth Context', () => {
  it('renders differently for authenticated users', () => {
    const { getByText } = renderWithAuth(
      <UserProfile />,
      { user: { email: 'test@example.com' }, loading: false }
    );
    
    expect(getByText('test@example.com')).toBeTruthy();
  });

  it('shows login prompt for unauthenticated users', () => {
    const { getByText } = renderWithAuth(
      <UserProfile />,
      { user: null, loading: false }
    );
    
    expect(getByText('Please log in')).toBeTruthy();
  });
});
```

#### Testing Async Component Behavior

```javascript
describe('Async Component Behavior', () => {
  it('handles loading states correctly', async () => {
    const { getByText, getByTestId, findByText } = render(
      <AsyncDataComponent />
    );

    // Initially shows loading
    expect(getByTestId('loading-spinner')).toBeTruthy();

    // Wait for data to load
    await findByText('Data loaded successfully');
    
    // Loading should be gone
    expect(() => getByTestId('loading-spinner')).toThrow();
  });

  it('handles error states', async () => {
    // Mock API to return error
    jest.spyOn(api, 'fetchData').mockRejectedValue(new Error('API Error'));

    const { findByText } = render(<AsyncDataComponent />);

    await findByText('Error loading data');
  });
});
```

## Unit Testing

### Testing Utility Functions

Unit tests for utility functions focus on testing pure functions with predictable inputs and outputs.

#### Quiz Utils Testing

Our quiz utility functions demonstrate comprehensive unit testing patterns:

```javascript
// src/utils/__tests__/quizUtils.test.js
import { calculateRecommendation } from '../quizUtils';

describe('Quiz Utils', () => {
  describe('calculateRecommendation', () => {
    const mockMappings = [
      { minScore: 0, maxScore: 5, recommendation: 'Beginner Fitness Plan' },
      { minScore: 6, maxScore: 10, recommendation: 'Intermediate Fitness Plan' },
      { minScore: 11, maxScore: 15, recommendation: 'Advanced Fitness Plan' },
    ];

    // Test normal cases
    it('returns beginner plan for low scores', () => {
      const answers = { q1: '0', q2: '1', q3: '0' };
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('returns intermediate plan for medium scores', () => {
      const answers = { q1: '2', q2: '2', q3: '2' };
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Intermediate Fitness Plan');
    });

    it('returns advanced plan for high scores', () => {
      const answers = { q1: '4', q2: '4', q3: '4' };
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Advanced Fitness Plan');
    });

    // Test edge cases
    it('returns default plan when no mapping matches', () => {
      const answers = { q1: '6', q2: '6', q3: '6' };
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty answers', () => {
      const answers = {};
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty mappings', () => {
      const answers = { q1: '2', q2: '2' };
      const result = calculateRecommendation(answers, []);
      expect(result).toBe('Beginner Fitness Plan');
    });
  });

  describe('calculateQuizScore', () => {
    it('calculates correct score from answers', () => {
      const answers = {
        'q1': '2',
        'q2': '3', 
        'q3': '1'
      };
      
      const score = calculateQuizScore(answers);
      expect(score).toBe(6); // 2 + 3 + 1
    });

    it('handles non-numeric answers', () => {
      const answers = {
        'q1': 'Beginner',
        'q2': 'Intermediate', 
        'q3': 'Advanced'
      };
      
      const score = calculateQuizScore(answers);
      expect(typeof score).toBe('number');
      expect(score).toBeGreaterThanOrEqual(0);
    });

    it('returns 0 for empty answers', () => {
      const score = calculateQuizScore({});
      expect(score).toBe(0);
    });

    it('ignores invalid answers', () => {
      const answers = {
        'q1': '2',
        'q2': null,
        'q3': undefined,
        'q4': '1'
      };
      
      const score = calculateQuizScore(answers);
      expect(score).toBe(3); // 2 + 1, ignoring null/undefined
    });
  });
});
```

#### Data Transformation Testing

```javascript
// src/utils/__tests__/dataTransforms.test.js
import { formatExerciseData, validateUserInput } from '../dataTransforms';

describe('Data Transformation Utils', () => {
  describe('formatExerciseData', () => {
    it('formats raw exercise data correctly', () => {
      const rawData = {
        id: 'ex1',
        exerciseName: 'push-ups',
        duration: '300', // seconds
        createdAt: new Date('2024-01-01')
      };

      const formatted = formatExerciseData(rawData);
      
      expect(formatted).toEqual({
        id: 'ex1',
        name: 'Push-ups',
        duration: '5 minutes',
        date: '2024-01-01'
      });
    });

    it('handles missing optional fields', () => {
      const rawData = {
        exerciseName: 'squats'
      };

      const formatted = formatExerciseData(rawData);
      
      expect(formatted.name).toBe('Squats');
      expect(formatted.duration).toBe('Unknown');
      expect(formatted.date).toBe('Unknown');
    });
  });

  describe('validateUserInput', () => {
    it('validates email format', () => {
      expect(validateUserInput('test@example.com', 'email')).toBe(true);
      expect(validateUserInput('invalid-email', 'email')).toBe(false);
      expect(validateUserInput('', 'email')).toBe(false);
    });

    it('validates password strength', () => {
      expect(validateUserInput('password123', 'password')).toBe(true);
      expect(validateUserInput('weak', 'password')).toBe(false);
      expect(validateUserInput('', 'password')).toBe(false);
    });

    it('validates required fields', () => {
      expect(validateUserInput('some value', 'required')).toBe(true);
      expect(validateUserInput('', 'required')).toBe(false);
      expect(validateUserInput('   ', 'required')).toBe(false);
    });
  });
});
```

### Testing Custom Hooks

```javascript
// src/hooks/__tests__/useExerciseData.test.js
import { renderHook, act } from '@testing-library/react-native';
import useExerciseData from '../useExerciseData';

// Mock Firebase
jest.mock('../../config/firebase');

describe('useExerciseData Hook', () => {
  it('loads exercise data on mount', async () => {
    const { result, waitForNextUpdate } = renderHook(() => 
      useExerciseData('user-123')
    );

    // Initially loading
    expect(result.current.loading).toBe(true);
    expect(result.current.exercises).toEqual([]);

    // Wait for data to load
    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.exercises).toHaveLength(3);
  });

  it('handles errors gracefully', async () => {
    // Mock Firebase to throw error
    const mockGetDocs = jest.fn().mockRejectedValue(new Error('Network error'));
    require('firebase/firestore').getDocs = mockGetDocs;

    const { result, waitForNextUpdate } = renderHook(() => 
      useExerciseData('user-123')
    );

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('Network error');
    expect(result.current.exercises).toEqual([]);
  });

  it('adds new exercise', async () => {
    const { result, waitForNextUpdate } = renderHook(() => 
      useExerciseData('user-123')
    );

    await waitForNextUpdate(); // Wait for initial load

    act(() => {
      result.current.addExercise({
        name: 'New Exercise',
        duration: 600
      });
    });

    expect(result.current.exercises).toHaveLength(4);
    expect(result.current.exercises[3].name).toBe('New Exercise');
  });
});
```

## Integration Testing

### Testing Context Providers

Integration tests verify how different parts of the app work together, especially context providers and their consumers.

#### AuthContext Integration Testing

```javascript
// src/contexts/__tests__/AuthContext.test.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthContext';

// Mock Firebase
jest.mock('../../config/firebase');
jest.mock('firebase/auth');
jest.mock('firebase/firestore');

const TestComponent = () => {
  const { user, loading, login, logout } = useAuth();
  
  if (loading) return <Text testID="loading">Loading...</Text>;
  
  return (
    <View>
      <Text testID="user-status">
        {user ? `Logged in: ${user.email}` : 'Not logged in'}
      </Text>
      {!user ? (
        <TouchableOpacity 
          testID="login-btn" 
          onPress={() => login('test@example.com', 'password')}
        >
          <Text>Login</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity testID="logout-btn" onPress={logout}>
          <Text>Logout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

describe('AuthContext Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides authentication context to children', () => {
    const { getByTestId } = render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(getByTestId('user-status')).toBeTruthy();
  });

  it('handles login flow', async () => {
    // Mock successful login
    const mockSignIn = jest.fn().mockResolvedValue({
      user: { uid: 'test-uid', email: 'test@example.com' }
    });
    require('firebase/auth').signInWithEmailAndPassword = mockSignIn;

    const { getByTestId, findByText } = render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.press(getByTestId('login-btn'));

    await findByText('Logged in: test@example.com');
    expect(mockSignIn).toHaveBeenCalledWith(
      expect.anything(),
      'test@example.com',
      'password'
    );
  });

  it('handles logout flow', async () => {
    // Mock user is logged in
    const mockSignOut = jest.fn().mockResolvedValue();
    require('firebase/auth').signOut = mockSignOut;

    const { getByTestId, findByText } = render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Simulate logged in state
    act(() => {
      // Trigger auth state change
    });

    fireEvent.press(getByTestId('logout-btn'));

    await findByText('Not logged in');
    expect(mockSignOut).toHaveBeenCalled();
  });

  it('throws error when used outside provider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');
    
    consoleSpy.mockRestore();
  });
});
```

### Screen Integration Testing

```javascript
// src/screens/__tests__/QuizScreen.integration.test.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthProvider } from '../../contexts/AuthContext';
import QuizScreen from '../QuizScreen';

// Mock navigation
const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn()
};

const renderWithProviders = (component) => {
  return render(
    <AuthProvider>
      {component}
    </AuthProvider>
  );
};

describe('QuizScreen Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('completes full quiz flow', async () => {
    const { getByText, getByTestId, findByText } = renderWithProviders(
      <QuizScreen navigation={mockNavigation} />
    );

    // Should show first question
    await findByText('Question 1 of 3');

    // Answer first question
    fireEvent.press(getByText('Beginner'));
    fireEvent.press(getByText('Next'));

    // Should advance to second question
    await findByText('Question 2 of 3');

    // Answer second question
    fireEvent.press(getByText('Low'));
    fireEvent.press(getByText('Next'));

    // Should advance to third question
    await findByText('Question 3 of 3');

    // Answer final question
    fireEvent.press(getByText('Sedentary'));
    fireEvent.press(getByText('Finish'));

    // Should show results
    await findByText('Your Recommendation');
    expect(getByText('Beginner Fitness Plan')).toBeTruthy();
  });

  it('shows progress correctly', async () => {
    const { getByTestId, findByText } = renderWithProviders(
      <QuizScreen navigation={mockNavigation} />
    );

    await findByText('Question 1 of 3');
    
    // Progress should be 33%
    const progressBar = getByTestId('progress-bar');
    expect(progressBar.props.progress).toBeCloseTo(0.33, 1);
  });

  it('handles back navigation', async () => {
    const { getByText, findByText } = renderWithProviders(
      <QuizScreen navigation={mockNavigation} />
    );

    await findByText('Question 1 of 3');

    // Answer and proceed
    fireEvent.press(getByText('Beginner'));
    fireEvent.press(getByText('Next'));

    await findByText('Question 2 of 3');

    // Go back
    fireEvent.press(getByText('Back'));

    // Should be back to first question
    await findByText('Question 1 of 3');
  });
});
```

## Firebase Testing and Mocking

### Firebase Mock Setup

Our comprehensive Firebase mocking strategy ensures tests run reliably without external dependencies:

```javascript
// jest.setup.js - Global Firebase mocks
jest.mock('./src/config/firebase', () => ({
  auth: {
    onAuthStateChanged: jest.fn(),
  },
  db: {
    collection: jest.fn(),
    doc: jest.fn(),
  },
}));

jest.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  onAuthStateChanged: jest.fn(),
}));

jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn(),
  collection: jest.fn(),
  addDoc: jest.fn(),
  getDocs: jest.fn(),
  deleteDoc: jest.fn(),
  updateDoc: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  orderBy: jest.fn(),
}));
```

### Testing Firebase Operations

```javascript
// src/services/__tests__/firebaseService.test.js
import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { 
  getUserExercises, 
  addUserExercise, 
  deleteUserExercise 
} from '../firebaseService';

jest.mock('firebase/firestore');

describe('Firebase Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getUserExercises', () => {
    it('fetches user exercises successfully', async () => {
      // Mock Firestore response
      const mockExercises = [
        { id: 'ex1', data: () => ({ name: 'Push-ups', duration: 300 }) },
        { id: 'ex2', data: () => ({ name: 'Squats', duration: 240 }) }
      ];

      getDocs.mockResolvedValue({
        docs: mockExercises
      });

      const exercises = await getUserExercises('user-123');

      expect(collection).toHaveBeenCalledWith(expect.anything(), 'exercises');
      expect(getDocs).toHaveBeenCalled();
      expect(exercises).toHaveLength(2);
      expect(exercises[0]).toEqual({
        id: 'ex1',
        name: 'Push-ups',
        duration: 300
      });
    });

    it('handles empty result', async () => {
      getDocs.mockResolvedValue({ docs: [] });

      const exercises = await getUserExercises('user-123');

      expect(exercises).toEqual([]);
    });

    it('handles errors', async () => {
      getDocs.mockRejectedValue(new Error('Network error'));

      await expect(getUserExercises('user-123')).rejects.toThrow('Network error');
    });
  });

  describe('addUserExercise', () => {
    it('adds exercise successfully', async () => {
      const mockDocRef = { id: 'new-exercise-id' };
      addDoc.mockResolvedValue(mockDocRef);

      const exerciseData = {
        name: 'Burpees',
        duration: 180,
        userId: 'user-123'
      };

      const result = await addUserExercise(exerciseData);

      expect(addDoc).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          ...exerciseData,
          createdAt: expect.any(Date)
        })
      );
      expect(result.id).toBe('new-exercise-id');
    });
  });

  describe('deleteUserExercise', () => {
    it('deletes exercise successfully', async () => {
      deleteDoc.mockResolvedValue();

      await deleteUserExercise('exercise-123');

      expect(deleteDoc).toHaveBeenCalledWith(expect.anything());
    });
  });
});
```

### Testing Authentication Flows

```javascript
// src/services/__tests__/authService.test.js
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { signUpUser, signInUser, signOutUser } from '../authService';

jest.mock('firebase/auth');
jest.mock('firebase/firestore');

describe('Auth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('signUpUser', () => {
    it('creates user and profile successfully', async () => {
      const mockUser = { uid: 'new-user-id', email: 'test@example.com' };
      createUserWithEmailAndPassword.mockResolvedValue({ user: mockUser });
      setDoc.mockResolvedValue();

      const result = await signUpUser('test@example.com', 'password123');

      expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'test@example.com',
        'password123'
      );
      expect(setDoc).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          uid: 'new-user-id',
          email: 'test@example.com',
          isAdmin: false,
          createdAt: expect.any(Date)
        })
      );
      expect(result).toEqual(mockUser);
    });

    it('handles signup errors', async () => {
      createUserWithEmailAndPassword.mockRejectedValue(
        new Error('Email already exists')
      );

      await expect(signUpUser('test@example.com', 'password123'))
        .rejects.toThrow('Email already exists');
    });
  });

  describe('signInUser', () => {
    it('signs in user successfully', async () => {
      const mockUser = { uid: 'user-id', email: 'test@example.com' };
      signInWithEmailAndPassword.mockResolvedValue({ user: mockUser });

      const result = await signInUser('test@example.com', 'password123');

      expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        'test@example.com',
        'password123'
      );
      expect(result).toEqual(mockUser);
    });

    it('handles invalid credentials', async () => {
      signInWithEmailAndPassword.mockRejectedValue(
        new Error('Invalid credentials')
      );

      await expect(signInUser('test@example.com', 'wrongpassword'))
        .rejects.toThrow('Invalid credentials');
    });
  });
});
```

## Test Data Management

### Mock Data Creation

```javascript
// src/__tests__/mockData.js
export const mockUser = {
  uid: 'test-user-123',
  email: 'test@example.com',
  isAdmin: false,
  createdAt: new Date('2024-01-01'),
  lastQuizTaken: null,
  currentRecommendation: 'Beginner Fitness Plan'
};

export const mockAdminUser = {
  ...mockUser,
  uid: 'admin-user-123',
  email: 'admin@example.com',
  isAdmin: true
};

export const mockQuizQuestions = [
  {
    id: 'q1',
    question: 'What is your current fitness level?',
    options: ['Beginner', 'Intermediate', 'Advanced'],
    order: 1,
    createdAt: new Date('2024-01-01')
  },
  {
    id: 'q2',
    question: 'How often do you exercise?',
    options: ['Never', 'Rarely', 'Sometimes', 'Often'],
    order: 2,
    createdAt: new Date('2024-01-01')
  }
];

export const mockExercises = [
  {
    id: 'ex1',
    userId: 'test-user-123',
    exerciseName: 'Push-ups',
    duration: '300',
    createdAt: new Date('2024-01-01')
  },
  {
    id: 'ex2',
    userId: 'test-user-123',
    exerciseName: 'Squats',
    duration: '240',
    createdAt: new Date('2024-01-02')
  }
];

export const mockArticles = [
  {
    id: 'art1',
    title: 'Getting Started with Fitness',
    excerpt: 'A beginner\'s guide to fitness',
    content: 'Full article content here...',
    imageUrl: 'https://example.com/image1.jpg',
    createdAt: new Date('2024-01-01')
  }
];

// Helper functions for creating test data
export const createMockUser = (overrides = {}) => ({
  ...mockUser,
  ...overrides
});

export const createMockExercise = (overrides = {}) => ({
  ...mockExercises[0],
  id: `ex-${Math.random().toString(36).substr(2, 9)}`,
  ...overrides
});
```

### Test Data Setup and Teardown

```javascript
// src/__tests__/testUtils.js
import { mockUser, mockQuizQuestions } from './mockData';

// Firebase mock helpers
export const mockFirebaseData = (collection, data) => {
  const getDocs = require('firebase/firestore').getDocs;
  getDocs.mockResolvedValue({
    docs: data.map(item => ({
      id: item.id,
      data: () => item
    }))
  });
};

export const mockAuthState = (user = null) => {
  const onAuthStateChanged = require('firebase/auth').onAuthStateChanged;
  onAuthStateChanged.mockImplementation((auth, callback) => {
    callback(user);
    return () => {}; // Unsubscribe function
  });
};

// Test environment setup
export const setupTestEnvironment = () => {
  // Reset all mocks
  jest.clearAllMocks();
  
  // Set up default auth state
  mockAuthState(mockUser);
  
  // Set up default Firestore data
  mockFirebaseData('quizQuestions', mockQuizQuestions);
  
  // Suppress console warnings
  const originalWarn = console.warn;
  console.warn = jest.fn();
  
  return () => {
    console.warn = originalWarn;
  };
};

// Custom render with providers
export const renderWithProviders = (component, options = {}) => {
  const { authUser = mockUser, ...renderOptions } = options;
  
  // Set auth state
  mockAuthState(authUser);
  
  return render(
    <AuthProvider>
      {component}
    </AuthProvider>,
    renderOptions
  );
};
```

## Continuous Integration

### GitHub Actions Setup

```yaml
# .github/workflows/test.yml
name: Test Suite

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Run tests
        run: npm test -- --coverage --watchAll=false

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
          fail_ci_if_error: true

      - name: Build app
        run: npx expo export --platform web

  test-android:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Setup Java
        uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '11'

      - name: Test Android build
        run: npx expo prebuild --platform android --no-install
```

### Test Coverage Requirements

```javascript
// jest.config.js - Coverage thresholds
module.exports = {
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/config/firebase.js', // Exclude config files
    '!src/**/index.js' // Exclude index files
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    },
    './src/utils/': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90
    }
  }
};
```

## Testing Best Practices

### Writing Effective Tests

#### 1. Follow the AAA Pattern
```javascript
it('calculates correct quiz score', () => {
  // Arrange
  const answers = { q1: '2', q2: '3', q3: '1' };
  
  // Act
  const score = calculateQuizScore(answers);
  
  // Assert
  expect(score).toBe(6);
});
```

#### 2. Test Behavior, Not Implementation
```javascript
// ❌ Bad - Testing implementation details
it('calls useState with correct initial value', () => {
  const useStateSpy = jest.spyOn(React, 'useState');
  render(<Button title="Test" />);
  expect(useStateSpy).toHaveBeenCalledWith(false);
});

// ✅ Good - Testing behavior
it('shows loading state when pressed', () => {
  const { getByTestId } = render(
    <Button title="Test" loading={true} onPress={() => {}} />
  );
  expect(getByTestId('activity-indicator')).toBeTruthy();
});
```

#### 3. Use Descriptive Test Names
```javascript
// ❌ Bad
it('works correctly', () => {});

// ✅ Good
it('displays error message when email format is invalid', () => {});
it('disables submit button when form is invalid', () => {});
it('navigates to dashboard after successful login', () => {});
```

#### 4. Test Edge Cases
```javascript
describe('calculateRecommendation', () => {
  it('handles empty answers object', () => {});
  it('handles null/undefined answers', () => {});
  it('handles non-numeric answer values', () => {});
  it('handles missing recommendation mappings', () => {});
});
```

### Test Organization

#### 1. Group Related Tests
```javascript
describe('Button Component', () => {
  describe('rendering', () => {
    it('renders with correct title', () => {});
    it('applies correct variant styling', () => {});
  });
  
  describe('interactions', () => {
    it('calls onPress when clicked', () => {});
    it('does not call onPress when disabled', () => {});
  });
  
  describe('loading state', () => {
    it('shows loading indicator', () => {});
    it('disables interaction when loading', () => {});
  });
});
```

#### 2. Use Setup and Teardown
```javascript
describe('Component Tests', () => {
  let mockFunction;
  
  beforeEach(() => {
    mockFunction = jest.fn();
    jest.clearAllMocks();
  });
  
  afterEach(() => {
    cleanup();
  });
});
```

### Performance Testing

#### 1. Test Render Performance
```javascript
it('renders large lists efficiently', () => {
  const startTime = performance.now();
  
  const items = Array.from({ length: 1000 }, (_, i) => ({
    id: i,
    name: `Item ${i}`
  }));
  
  render(<LargeList items={items} />);
  
  const endTime = performance.now();
  expect(endTime - startTime).toBeLessThan(100); // Should render in < 100ms
});
```

#### 2. Test Memory Leaks
```javascript
it('cleans up listeners on unmount', () => {
  const unsubscribeSpy = jest.fn();
  jest.spyOn(firebase, 'onSnapshot').mockReturnValue(unsubscribeSpy);
  
  const { unmount } = render(<DataComponent />);
  
  unmount();
  
  expect(unsubscribeSpy).toHaveBeenCalled();
});
```

### Common Testing Pitfalls

#### ❌ Don't Test Implementation Details
```javascript
// Bad
expect(component.state.isLoading).toBe(true);

// Good
expect(getByTestId('loading-spinner')).toBeTruthy();
```

#### ❌ Don't Write Tests That Always Pass
```javascript
// Bad
it('component exists', () => {
  const component = render(<Button />);
  expect(component).toBeTruthy(); // Always passes
});

// Good
it('renders button with correct text', () => {
  const { getByText } = render(<Button title="Submit" />);
  expect(getByText('Submit')).toBeTruthy();
});
```

#### ❌ Don't Mock Everything
```javascript
// Bad - Over-mocking
jest.mock('../utils/simpleHelper');

// Good - Only mock external dependencies
jest.mock('firebase/firestore');
```

This comprehensive testing guide provides developers with the knowledge and tools needed to write effective, maintainable tests for the Endure Fitness App, ensuring code quality and confidence in deployments.
