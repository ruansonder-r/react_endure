# Architecture Overview

This document provides a comprehensive technical overview of the Endure Fitness App's architecture, explaining how different parts of the system work together to create a cohesive mobile fitness application.

## Table of Contents

- [High-Level Architecture](#high-level-architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Data Flow Patterns](#data-flow-patterns)
- [State Management](#state-management)
- [Navigation Architecture](#navigation-architecture)
- [Component Architecture](#component-architecture)
- [Styling Architecture](#styling-architecture)
- [Firebase Integration](#firebase-integration)
- [Error Handling & Performance](#error-handling--performance)

## High-Level Architecture

The Endure Fitness App follows a **modular, component-based architecture** built on React Native. The application is structured as a single-page application (SPA) with client-side routing and real-time data synchronization.

### Architecture Principles

- **Component-Driven Development**: UI built from reusable, composable components
- **Unidirectional Data Flow**: Data flows down from parent to child components
- **Context-Based State Management**: Global state managed through React Context
- **Firebase-First Backend**: Leverages Firebase for authentication, database, and real-time features
- **Mobile-First Design**: Optimized for touch interfaces and mobile performance

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interface Layer                    │
├─────────────────────────────────────────────────────────────┤
│  React Native App (App.js)                                 │
│  ├── AuthProvider (Authentication Context)                 │
│  └── AppNavigator (Navigation Container)                   │
│      ├── AuthScreen (Unauthenticated)                     │
│      └── Authenticated Stack                              │
│          ├── DashboardScreen                             │
│          ├── QuizScreen                                   │
│          ├── ArticlesScreen                               │
│          ├── ExerciseTrackerScreen                        │
│          └── AdminScreen (Admin Only)                     │
├─────────────────────────────────────────────────────────────┤
│                    Component Library                        │
│  ├── Basic Components (Button, Input, Card)               │
│  └── Advanced Components (FlipCard, QuizSegment)          │
├─────────────────────────────────────────────────────────────┤
│                   Business Logic Layer                     │
│  ├── Contexts (AuthContext)                               │
│  ├── Utils (quizUtils, seedData)                          │
│  └── Data (sampleExercises)                               │
├─────────────────────────────────────────────────────────────┤
│                     Backend Services                       │
│  ├── Firebase Authentication                              │
│  ├── Firestore Database                                   │
│  └── Firebase Security Rules                              │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

The application leverages modern React Native technologies and Firebase services to create a robust, scalable fitness platform.

### Core Framework & Platform

- **React Native 0.79.5**: Cross-platform mobile framework
- **React 19.0.0**: UI library with latest features and performance improvements
- **Expo ~53.0.0**: Development platform for simplified building and deployment

### Navigation & Routing

- **@react-navigation/native 7.1.17**: Primary navigation library
- **@react-navigation/native-stack 7.3.25**: Stack navigator for screen transitions
- **react-native-screens 4.11.1**: Native screen optimization
- **react-native-safe-area-context 5.4.0**: Safe area handling

### Backend & Database

- **Firebase 12.1.0**: Complete backend solution
  - **Authentication**: Email/password and social login
  - **Firestore**: NoSQL document database
  - **Security Rules**: Server-side data validation
  - **Real-time Listeners**: Live data synchronization

### Styling & UI

- **NativeWind 4.1.23**: Tailwind CSS for React Native
- **TailwindCSS 3.4.17**: Utility-first CSS framework
- **expo-linear-gradient 14.1.2**: Gradient backgrounds
- **react-native-svg 15.11.2**: Scalable vector graphics

### State Management & Utils

- **React Context API**: Global state management (authentication)
- **React Hooks**: Local component state and lifecycle
- **nanoid 5.1.5**: Unique ID generation
- **Custom utilities**: Quiz logic, data formatting

### Development & Testing

- **Jest 29.7.0**: Testing framework
- **@testing-library/react-native 13.2.2**: Component testing utilities
- **TypeScript support**: Type definitions for enhanced development
- **Firebase Tools 13.0.2**: CLI for Firebase development

### Media & Assets

- **expo-image-picker 16.1.4**: Image selection and camera access
- **expo-av 15.1.7**: Audio/video playback capabilities

### Architecture Decision Rationale

#### Why React Native?
- **Cross-platform development**: Single codebase for iOS and Android
- **Performance**: Near-native performance with optimized components
- **Community**: Large ecosystem and strong community support
- **Developer experience**: Hot reloading and debugging tools

#### Why Firebase?
- **Rapid development**: Backend-as-a-Service reduces development time
- **Real-time capabilities**: Live data synchronization out of the box
- **Authentication**: Robust, secure user management
- **Scalability**: Automatically scales with user growth
- **Security**: Built-in security rules and data validation

#### Why NativeWind?
- **Familiar syntax**: Developers can use Tailwind CSS patterns
- **Rapid prototyping**: Utility classes for quick UI development
- **Consistency**: Standardized spacing, colors, and design tokens
- **Performance**: Compiled to StyleSheet for optimal performance

## Project Structure

The codebase follows a **feature-based organization** with clear separation of concerns. Each directory has a specific purpose and contains related functionality.

### Root Directory Structure

```
react_endure/
├── App.js                    # Main application entry point
├── src/                      # All application source code
│   ├── components/           # Reusable UI components
│   ├── screens/             # Full-screen views and pages
│   ├── navigation/          # Navigation configuration
│   ├── contexts/            # Global state management
│   ├── utils/               # Helper functions and utilities
│   ├── config/              # App configuration files
│   └── data/                # Static data and sample content
├── documentation/           # Developer documentation
├── scripts/                 # Automation and build scripts
├── assets/                  # Images, icons, splash screens
└── Configuration files      # Package.json, babel, etc.
```

### `/src` Directory Breakdown

#### `/src/components` - Reusable UI Building Blocks
Contains **8 core components** organized by complexity:

**Basic Components:**
- `Button.js` - Primary action button with variants
- `Input.js` - Form input with validation
- `Card.js` - Content container
- `LoadingSpinner.js` - Loading state indicator

**Advanced Components:**
- `GlassyButton.js` - Animated button with glass morphism
- `FlipCard.js` - Interactive card with flip animation
- `QuizSegment.js` - Quiz question component with progress
- `BentoBoxLayout.js` - Dynamic grid layout system

**Testing Structure:**
- `__tests__/` - Component unit tests and integration tests

#### `/src/screens` - Application Views
Contains **10 main screens** that represent complete user interfaces:

**Public Screens:**
- `AuthScreen.js` - Login and registration interface

**Authenticated Screens:**
- `DashboardScreen.js` - Main hub after login
- `QuizScreen.js` - Fitness assessment interface
- `ArticlesScreen.js` - Fitness content listing
- `ArticleDetailScreen.js` - Individual article reading
- `ExerciseTrackerScreen.js` - Workout logging
- `ExerciseListScreen.js` - Exercise browsing
- `ExerciseDetailScreen.js` - Exercise instructions

**Admin Screens:**
- `AdminScreen.js` - Content management panel
- `ComponentDemoScreen.js` - UI component showcase

#### `/src/navigation` - Routing Configuration
- `AppNavigator.js` - Central navigation configuration
  - Stack navigator setup
  - Authentication-based routing
  - Screen header customization
  - Admin access control

#### `/src/contexts` - Global State Management
- `AuthContext.js` - Authentication state provider
  - User authentication status
  - Firebase auth integration
  - User profile management
  - Admin role detection

#### `/src/utils` - Business Logic
- `quizUtils.js` - Quiz scoring and recommendation logic
- `seedData.js` - Database initialization utilities

#### `/src/config` - Application Configuration
- `firebase.template.js` - Firebase configuration template
- `firebase.js` - Actual Firebase configuration (excluded from git)

#### `/src/data` - Static Content
- `sampleExercises.js` - Default exercise database

### File Naming Conventions

The project follows **PascalCase** for component files and **camelCase** for utility files:

```javascript
// Components (PascalCase)
Button.js
AuthScreen.js
AppNavigator.js

// Utilities (camelCase)
quizUtils.js
seedData.js
firebase.js
```

### Import/Export Patterns

The project uses **ES6 modules** with consistent import patterns:

```javascript
// Default exports for components
export default Button;

// Named exports for utilities
export { calculateQuizScore, generateRecommendation };

// Mixed exports
export default AuthContext;
export { useAuth };
```

### Testing Structure

Tests are co-located with their respective source files:

```
src/
├── components/
│   ├── Button.js
│   └── __tests__/
│       ├── Button.test.js        # Comprehensive tests
│       └── Button.simple.test.js  # Basic functionality
└── utils/
    ├── quizUtils.js
    └── __tests__/
        └── quizUtils.test.js
```

## Data Flow Patterns

The application follows a **unidirectional data flow** pattern where data moves in a predictable direction from Firebase to the UI, ensuring consistent state management and easier debugging.

### Data Flow Architecture

```
Firebase Cloud ←→ React Native App
     ↓                    ↓
┌─────────┐         ┌─────────────┐
│ Firestore│         │ AuthContext │
│ Database │   ←→    │ (Global)    │
└─────────┘         └─────────────┘
     ↓                    ↓
┌─────────┐         ┌─────────────┐
│   Auth  │         │   Screens   │
│ Service │   ←→    │  (Local)    │
└─────────┘         └─────────────┘
                          ↓
                   ┌─────────────┐
                   │ Components  │
                   │   (Props)   │
                   └─────────────┘
```

### Authentication Data Flow

The authentication system demonstrates the complete data flow pattern:

#### 1. Initial App Load
```javascript
// App.js - Entry Point
App() {
  return (
    <AuthProvider>  {/* 1. Wrap app with auth context */}
      <AppNavigator />
    </AuthProvider>
  );
}

// AuthContext.js - Global State Management
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {  // 2. Listen to Firebase auth
    if (user) {
      const userDoc = await getDoc(doc(db, 'users', user.uid));   // 3. Fetch user profile
      setUser({ ...user, ...userDoc.data() });                   // 4. Update global state
    } else {
      setUser(null);                                              // 5. Clear state on logout
    }
    setLoading(false);                                            // 6. Update loading state
  });
}, []);
```

#### 2. Screen-Level Data Access
```javascript
// AppNavigator.js - Navigation Logic
const AppNavigator = () => {
  const { user, loading } = useAuth();  // 7. Access global auth state

  if (loading) return <LoadingSpinner />;  // 8. Show loading while auth resolves

  return (
    <Stack.Navigator>
      {user ? (
        // 9. Show authenticated screens
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      ) : (
        // 10. Show login screen
        <Stack.Screen name="Auth" component={AuthScreen} />
      )}
    </Stack.Navigator>
  );
};
```

### Firestore Data Flow Patterns

The app uses several patterns for fetching and displaying Firebase data:

#### Pattern 1: Loading State Pattern
```javascript
const [articles, setArticles] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const fetchArticles = async () => {
  try {
    setLoading(true);                                    // 1. Set loading state
    const articlesRef = collection(db, 'articles');     // 2. Create Firestore reference
    const snapshot = await getDocs(articlesRef);        // 3. Fetch data
    const articlesData = snapshot.docs.map(doc => ({    // 4. Transform data
      id: doc.id,
      ...doc.data()
    }));
    setArticles(articlesData);                          // 5. Update component state
  } catch (err) {
    setError(err.message);                              // 6. Handle errors
  } finally {
    setLoading(false);                                  // 7. Clear loading state
  }
};
```

#### Pattern 2: Fallback Data Pattern
```javascript
// Try Firebase first, fallback to local data
const fetchExercises = async () => {
  try {
    const firestoreExercises = await getDocs(exercisesQuery);
    
    if (firestoreExercises.empty) {
      // Fallback to sample data if Firebase is empty
      const sampleExercises = getExercisesByCategory(recommendationName);
      setExercises(sampleExercises);
    } else {
      setExercises(firestoreExercises.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })));
    }
  } catch (error) {
    // On error, use sample data as fallback
    const sampleExercises = getExercisesByCategory(recommendationName);
    setExercises(sampleExercises);
  }
};
```

#### Pattern 3: Data Transformation Pattern
```javascript
// Transform Firebase data for UI components
const transformArticleData = (firebaseDoc) => ({
  id: firebaseDoc.id,
  title: firebaseDoc.data().title,
  description: firebaseDoc.data().excerpt || 
               firebaseDoc.data().content?.substring(0, 150) + '...',
  image: firebaseDoc.data().imageUrl,
  author: firebaseDoc.data().author || 'Endure Team',
  readTime: firebaseDoc.data().readTime || '5 min read',
  createdAt: firebaseDoc.data().createdAt
});
```

### Component Data Passing Patterns

#### Props Down Pattern
```javascript
// Parent screen passes data down to components
const DashboardScreen = () => {
  const { user } = useAuth();  // Global state access
  const [quizResult, setQuizResult] = useState(null);  // Local state

  return (
    <View>
      {/* Pass data down as props */}
      <WelcomeCard user={user} />
      <QuizResultCard result={quizResult} />
      <NavigationCard onNavigate={handleNavigation} />
    </View>
  );
};

// Child component receives data via props
const WelcomeCard = ({ user }) => (
  <Card>
    <Text>Welcome back, {user.email}!</Text>
  </Card>
);
```

#### Callback Up Pattern
```javascript
// Child components communicate back to parent via callbacks
const QuizScreen = () => {
  const [answers, setAnswers] = useState({});

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  return (
    <View>
      {questions.map(question => (
        <QuizSegment
          key={question.id}
          question={question}
          onAnswerSelect={handleAnswerSelect}  // Callback function
        />
      ))}
    </View>
  );
};
```

### Real-time Data Synchronization

The authentication context demonstrates real-time data flow:

```javascript
// Real-time listener maintains sync with Firebase
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    // This listener fires automatically when:
    // - User logs in
    // - User logs out  
    // - User session expires
    // - User profile changes
    
    // Automatically updates all components using useAuth()
    setUser(user ? await enrichUserData(user) : null);
  });

  return unsubscribe;  // Cleanup listener on unmount
}, []);
```

### Error Handling in Data Flow

```javascript
// Centralized error handling pattern
const handleAsyncOperation = async (operation, fallback) => {
  try {
    setLoading(true);
    const result = await operation();
    return result;
  } catch (error) {
    console.error('Operation failed:', error);
    if (fallback) {
      return fallback();
    }
    setError('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};
```

## State Management

The application uses a **hybrid state management approach** combining React Context for global state and React Hooks for local component state. This provides the right balance of simplicity and performance.

### State Management Architecture

```
┌─────────────────────────────────────┐
│            Global State             │
│         (React Context)             │
├─────────────────────────────────────┤
│  AuthContext                        │
│  ├── user: User | null              │
│  ├── loading: boolean               │
│  ├── login()                        │
│  ├── signup()                       │
│  └── logout()                       │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│           Local State               │
│        (Component Level)            │
├─────────────────────────────────────┤
│  Screen-specific state:             │
│  ├── Loading states                 │
│  ├── Form data                      │
│  ├── UI state (modals, etc.)       │
│  └── Fetched data                   │
└─────────────────────────────────────┘
```

### Global State Management - AuthContext

The **AuthContext** is the primary global state provider, managing user authentication and profile data across the entire application.

#### AuthContext Implementation

```javascript
// src/contexts/AuthContext.js
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);      // Current user object
  const [loading, setLoading] = useState(true); // Auth resolution state

  // Real-time authentication listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch additional user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        
        if (userDoc.exists()) {
          // Merge Firebase auth data with Firestore profile
          setUser({ ...firebaseUser, ...userDoc.data() });
        } else {
          // Create new user profile in Firestore
          const newUserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            isAdmin: false,
            createdAt: new Date(),
            lastQuizTaken: null,
            currentRecommendation: null
          };
          
          await setDoc(doc(db, 'users', firebaseUser.uid), newUserProfile);
          setUser({ ...firebaseUser, ...newUserProfile });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe; // Cleanup listener
  }, []);

  // Authentication methods
  const signup = async (email, password) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    return user;
  };

  const login = async (email, password) => {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  };

  const logout = () => signOut(auth);

  const value = { user, loading, signup, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

#### AuthContext Usage Pattern

```javascript
// In any component or screen
const SomeScreen = () => {
  const { user, loading, logout } = useAuth();

  if (loading) return <LoadingSpinner />;
  
  if (!user) return <Text>Please log in</Text>;

  return (
    <View>
      <Text>Welcome, {user.email}!</Text>
      {user.isAdmin && <AdminPanel />}
      <Button title="Logout" onPress={logout} />
    </View>
  );
};
```

### Local State Management Patterns

Each screen and component manages its own local state using React Hooks. This keeps the global state minimal and components focused.

#### Pattern 1: Form State Management

```javascript
// AuthScreen.js - Login/Signup form state
const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    try {
      setLoading(true);
      setError('');
      
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <Input
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
      />
      <Input
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
      />
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
      <Button
        title={isLogin ? 'Login' : 'Sign Up'}
        onPress={handleAuth}
        loading={loading}
      />
    </View>
  );
};
```

#### Pattern 2: Data Fetching State

```javascript
// ArticlesScreen.js - Managing fetched data state
const ArticlesScreen = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchArticles = useCallback(async () => {
    try {
      setError(null);
      const articlesRef = collection(db, 'articles');
      const snapshot = await getDocs(articlesRef);
      const articlesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setArticles(articlesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchArticles();
  };

  // Component renders based on state...
};
```

#### Pattern 3: Quiz State Management

```javascript
// QuizScreen.js - Complex multi-step form state
const QuizScreen = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleQuizSubmit();
    }
  };

  const handleQuizSubmit = async () => {
    try {
      setLoading(true);
      const score = calculateQuizScore(answers);
      const recommendation = generateRecommendation(score);
      
      // Save results to Firebase
      await setDoc(doc(db, 'users', user.uid), {
        lastQuizTaken: new Date(),
        currentRecommendation: recommendation
      }, { merge: true });
      
      setQuizComplete(true);
    } catch (error) {
      console.error('Quiz submission failed:', error);
    } finally {
      setLoading(false);
    }
  };

  // Component renders based on current state...
};
```

### State Update Patterns

#### Immutable State Updates

The application follows React's immutable state update patterns:

```javascript
// ❌ WRONG - Mutating state directly
const handleAnswerChange = (questionId, answer) => {
  answers[questionId] = answer; // Mutates existing object
  setAnswers(answers); // React won't detect the change
};

// ✅ CORRECT - Creating new state object
const handleAnswerChange = (questionId, answer) => {
  setAnswers(prev => ({
    ...prev,              // Spread existing properties
    [questionId]: answer  // Override specific property
  }));
};

// ✅ CORRECT - Array updates
const addExercise = (newExercise) => {
  setExercises(prev => [...prev, newExercise]); // Create new array
};

const removeExercise = (exerciseId) => {
  setExercises(prev => prev.filter(ex => ex.id !== exerciseId));
};
```

#### Derived State Pattern

When state can be computed from other state, use derived values instead of storing redundant state:

```javascript
// ❌ WRONG - Storing redundant state
const [answers, setAnswers] = useState({});
const [isComplete, setIsComplete] = useState(false);
const [progress, setProgress] = useState(0);

// ✅ CORRECT - Derive values from primary state
const [answers, setAnswers] = useState({});

// Derived values computed during render
const answeredCount = Object.keys(answers).length;
const isComplete = answeredCount === questions.length;
const progress = (answeredCount / questions.length) * 100;
```

### Performance Considerations

#### State Colocation

Keep state as close to where it's used as possible:

```javascript
// ❌ WRONG - State too high in component tree
const App = () => {
  const [modalVisible, setModalVisible] = useState(false); // Used only in one screen
  
  return (
    <AuthProvider>
      <AppNavigator modalVisible={modalVisible} setModalVisible={setModalVisible} />
    </AuthProvider>
  );
};

// ✅ CORRECT - State colocated with usage
const SettingsScreen = () => {
  const [modalVisible, setModalVisible] = useState(false); // Used only here
  
  return (
    <View>
      <Button onPress={() => setModalVisible(true)} />
      <Modal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
};
```

#### Avoiding Unnecessary Re-renders

Use `useCallback` and `useMemo` for optimization when needed:

```javascript
const ExpensiveComponent = ({ items, onSelect }) => {
  // Memoize expensive calculations
  const processedItems = useMemo(() => {
    return items.map(item => ({
      ...item,
      score: calculateComplexScore(item)
    }));
  }, [items]);

  // Memoize callback functions
  const handleSelect = useCallback((item) => {
    onSelect(item.id);
  }, [onSelect]);

  return (
    <FlatList
      data={processedItems}
      renderItem={({ item }) => (
        <Item item={item} onPress={() => handleSelect(item)} />
      )}
    />
  );
};
```

## Navigation Architecture

The app uses **React Navigation v7** with a stack-based navigation system that adapts based on user authentication status and admin privileges.

### Navigation Structure

```
NavigationContainer
└── Stack.Navigator (AppNavigator)
    ├── AuthScreen (if not authenticated)
    └── Authenticated Stack (if authenticated)
        ├── DashboardScreen
        ├── QuizScreen
        ├── ArticlesScreen
        ├── ArticleDetailScreen
        ├── ExerciseTrackerScreen
        ├── ExerciseListScreen
        ├── ExerciseDetailScreen
        └── Admin Stack (if user.isAdmin)
            ├── AdminScreen
            └── ComponentDemoScreen
```

### Authentication-Based Routing

```javascript
// AppNavigator.js - Conditional routing
const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          // Authenticated user screens
          <>
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} />
            {/* ... other screens */}
            
            {user.isAdmin && (
              <>
                <Stack.Screen name="Admin" component={AdminScreen} />
                <Stack.Screen name="ComponentDemo" component={ComponentDemoScreen} />
              </>
            )}
          </>
        ) : (
          // Unauthenticated user screen
          <Stack.Screen name="Auth" component={AuthScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

## Component Architecture

The app follows a **hierarchical component structure** with clear separation between presentational and container components.

### Component Hierarchy

```
App.js (Root)
├── AuthProvider (Context)
└── AppNavigator (Navigation)
    ├── Screens (Container Components)
    │   ├── AuthScreen
    │   ├── DashboardScreen
    │   └── [Other Screens]
    └── Components (Presentational)
        ├── Basic Components
        │   ├── Button
        │   ├── Input
        │   ├── Card
        │   └── LoadingSpinner
        └── Advanced Components
            ├── GlassyButton
            ├── FlipCard
            ├── QuizSegment
            └── BentoBoxLayout
```

### Component Design Principles

- **Single Responsibility**: Each component has one clear purpose
- **Reusability**: Components accept props for customization
- **Composability**: Complex UIs built from simple components
- **Prop Interface**: Clear, typed prop interfaces

## Styling Architecture

The app uses a **hybrid styling approach** combining NativeWind (Tailwind CSS) with React Native StyleSheet for optimal flexibility and performance.

### Styling Strategy

```javascript
// Hybrid approach example
const AuthScreen = () => (
  <KeyboardAvoidingView 
    style={styles.container}        // StyleSheet for complex styles
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  >
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      className="flex-1"            // NativeWind for layout
    >
      <View className="flex-1 justify-center items-center px-6 py-10">
        <View className="w-full max-w-sm bg-white/95 rounded-3xl p-8">
          {/* Component content */}
        </View>
      </View>
    </LinearGradient>
  </KeyboardAvoidingView>
);
```

### Design System

- **Colors**: Nature-inspired palette with primary (#34495E) and secondary (#F1C40F)
- **Typography**: System fonts for performance
- **Spacing**: 8px grid system via Tailwind
- **Components**: Consistent styling patterns across all components

## Firebase Integration

The app leverages **Firebase v9+** with modular SDK for authentication, database, and real-time features.

### Firebase Architecture

- **Authentication**: Email/password with automatic profile creation
- **Firestore**: Document-based NoSQL database
- **Security Rules**: Server-side data validation
- **Real-time Listeners**: Live authentication state synchronization

### Security Implementation

```javascript
// Firestore Security Rules (firestore.rules)
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Articles are read-only for authenticated users
    match /articles/{articleId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                   get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

## Error Handling & Performance

### Error Handling Patterns

```javascript
// Centralized error handling
const handleAsyncOperation = async (operation, fallback) => {
  try {
    setLoading(true);
    return await operation();
  } catch (error) {
    console.error('Operation failed:', error);
    if (fallback) return fallback();
    setError('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};
```

### Performance Optimizations

- **Component Memoization**: `useMemo` and `useCallback` for expensive operations
- **State Colocation**: Keep state close to where it's used
- **Lazy Loading**: Dynamic imports for large components
- **Image Optimization**: Optimized assets and lazy loading
- **Firebase Optimization**: Efficient queries and real-time listeners

### Error Boundaries

```javascript
// App.js includes error boundary
try {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </AuthProvider>
  );
} catch (error) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'red' }}>Error loading app: {error.message}</Text>
    </View>
  );
}
```

## Conclusion

The Endure Fitness App architecture demonstrates modern React Native best practices with:

- **Modular Design**: Clear separation of concerns
- **Scalable State Management**: Context + local state hybrid approach  
- **Type Safety**: Consistent patterns and error handling
- **Performance Focus**: Optimized rendering and data fetching
- **Security First**: Firebase rules and proper authentication
- **Developer Experience**: Clear structure and comprehensive documentation

This architecture supports both current functionality and future feature expansion while maintaining code quality and performance.
