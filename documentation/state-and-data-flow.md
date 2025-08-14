# State and Data Flow

This guide explains how data moves through the Endure Fitness App and how different types of state are managed. This is written specifically for developers who are skilled in general programming but may be new to React, JavaScript, or mobile app state management concepts.

## Understanding State in React

### What is "State"?
Think of state as variables that can change over time and automatically update the user interface when they change. Unlike regular variables, when state changes, React automatically re-renders the parts of the UI that depend on that state.

**Non-React Analogy**: Imagine a digital clock display. The time is "state" - when the time changes, the display automatically updates to show the new time. You don't have to manually update each number on the display.

### Types of State in the Endure App

1. **Global State** - Data shared across the entire app (user authentication)
2. **Local Component State** - Data specific to one screen or component
3. **Form State** - User input data in forms
4. **Loading State** - Whether data is being fetched or operations are in progress
5. **Error State** - Information about failures or problems

## Global State Management

### AuthContext - The User Authentication Hub

The app uses **React Context** to share user authentication data across all screens.

**Location**: `src/contexts/AuthContext.js`

#### What it Manages
```javascript
// Global state managed by AuthContext
{
  user: {
    uid: "user123",
    email: "user@example.com", 
    isAdmin: false,
    currentRecommendation: "Beginner Fitness Plan",
    lastQuizTaken: "2024-01-15T10:30:00Z"
  },
  loading: false  // Whether auth is still loading
}
```

#### How it Works
```javascript
// 1. AuthProvider wraps the entire app
<AuthProvider>
  <App />
</AuthProvider>

// 2. Any screen can access user data
const { user, login, logout, loading } = useAuth();

// 3. When user logs in, ALL screens automatically get the new user data
```

#### Real-Time Updates
The AuthContext listens to Firebase authentication changes:

```javascript
// This runs automatically when auth state changes
onAuthStateChanged(auth, async (user) => {
  if (user) {
    // User logged in - fetch their profile data
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    setUser({ ...user, ...userDoc.data() });
  } else {
    // User logged out
    setUser(null);
  }
});
```

**Non-React Analogy**: Like a bulletin board in an office. When someone posts a new notice (user logs in), everyone in the office (all screens) can see the updated information immediately.

#### Key Functions Provided
- `login(email, password)` - Authenticate user
- `signup(email, password)` - Create new account  
- `logout()` - Sign out user
- `user` - Current user data (or null if not logged in)
- `loading` - Whether authentication is still initializing

## Local Component State Management

### useState Hook Pattern

Most screens use the `useState` hook to manage their own local data.

#### Common Pattern
```javascript
const [data, setData] = useState([]);        // The actual data
const [loading, setLoading] = useState(true); // Loading indicator
const [error, setError] = useState(null);    // Error information

useEffect(() => {
  loadData();
}, []); // Load data when component first renders

const loadData = async () => {
  try {
    setLoading(true);
    const result = await getDocs(collection(db, 'articles'));
    setData(result.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
```

### Examples by Screen

#### QuizScreen State Management
```javascript
const [questions, setQuestions] = useState([]);      // Quiz questions from Firebase
const [currentQuestion, setCurrentQuestion] = useState(0);  // Which question user is on
const [answers, setAnswers] = useState({});          // User's answers so far
const [loading, setLoading] = useState(true);        // Loading questions
const [submitting, setSubmitting] = useState(false); // Submitting quiz
```

**Data Flow**:
1. Load questions from Firebase → `setQuestions()`
2. User selects answer → `setAnswers()` with new answer
3. User clicks Next → `setCurrentQuestion()` with next index
4. User submits → `setSubmitting(true)`, calculate score, update Firebase

#### ArticlesScreen State Management
```javascript
const [articles, setArticles] = useState([]);        // Articles from Firebase
const [loading, setLoading] = useState(true);        // Loading indicator
```

**Data Flow**:
1. Load articles from Firebase → `setArticles()`
2. Transform articles for display component
3. User taps article → Navigate with article data

#### ExerciseTrackerScreen State Management
```javascript
const [exercises, setExercises] = useState([]);      // User's logged exercises
const [exerciseName, setExerciseName] = useState(''); // Form input
const [duration, setDuration] = useState('');        // Form input
const [loading, setLoading] = useState(false);       // Saving exercise
```

**Data Flow**:
1. Load user's exercises from Firebase → `setExercises()`
2. User types in form → `setExerciseName()`, `setDuration()`
3. User submits → Save to Firebase, reload exercises, clear form

## Form State Management

### Input Component Pattern

The app uses controlled components for all form inputs:

```javascript
// Parent component manages the state
const [email, setEmail] = useState('');

// Input component receives value and onChange function
<Input
  label="Email"
  value={email}                    // Current value
  onChangeText={setEmail}          // Function to update state
  placeholder="Enter your email"
/>
```

### Form Validation Pattern

```javascript
const handleSubmit = async () => {
  // Validate inputs
  if (!email || !password) {
    Alert.alert('Error', 'Please fill in all fields');
    return;
  }
  
  setLoading(true);
  try {
    await login(email, password);
  } catch (error) {
    Alert.alert('Error', error.message);
  } finally {
    setLoading(false);
  }
};
```

### Complex Form State (AdminScreen)

The AdminScreen manages multiple forms with complex state:

```javascript
// Question form state
const [questionText, setQuestionText] = useState('');
const [questionOptions, setQuestionOptions] = useState(['', '', '', '']);
const [questionOrder, setQuestionOrder] = useState('');

// Article form state  
const [articleTitle, setArticleTitle] = useState('');
const [articleExcerpt, setArticleExcerpt] = useState('');
const [articleContent, setArticleContent] = useState('');

// Tab state
const [activeTab, setActiveTab] = useState('questions');
```

**Non-React Analogy**: Like having multiple clipboards for different tasks. Each form has its own clipboard (state) to keep track of what the user has filled in.

## Data Loading Patterns

### Standard Data Loading Flow

1. **Initialize State**: Set loading to true, data to empty array
2. **Fetch Data**: Make Firebase query
3. **Transform Data**: Convert Firebase format to app format
4. **Update State**: Set data and loading to false
5. **Handle Errors**: Show user-friendly error messages

```javascript
const loadArticles = async () => {
  try {
    setLoading(true);
    
    // Firebase query
    const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    // Transform data
    const articlesData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Update state
    setArticles(articlesData);
  } catch (error) {
    console.error('Error loading articles:', error);
    // Could set error state here
  } finally {
    setLoading(false); // Always runs
  }
};
```

### Data Transformation Pattern

Many screens transform Firebase data for display:

```javascript
// Raw Firebase data
const firebaseArticle = {
  title: "HIIT Training",
  content: "High intensity interval training...",
  imageUrl: "https://...",
  createdAt: FirebaseTimestamp
};

// Transformed for UI component
const transformedArticle = {
  id: article.id,
  title: article.title,
  description: article.excerpt || article.content?.substring(0, 150) + '...',
  image: article.imageUrl,
  author: article.author || 'Endure Team',
  readTime: article.readTime || '5 min read',
  createdAt: article.createdAt
};
```

### Fallback Data Pattern

Some screens use fallback data when Firebase is empty:

```javascript
// Try Firebase first
const firestoreExercises = await getDocs(exercisesQuery);

if (firestoreExercises.length === 0) {
  // Fallback to sample data
  const sampleExercises = getExercisesByCategory(recommendationName);
  setExercises(sampleExercises);
} else {
  setExercises(firestoreExercises);
}
```

## State Update Patterns

### Immediate Updates
```javascript
// Simple value update
setEmail('new@email.com');

// Counter increment
setCurrentQuestion(currentQuestion + 1);
```

### Object Updates
```javascript
// Update object property (WRONG - mutates state)
answers[questionId] = newAnswer; // DON'T DO THIS

// Update object property (CORRECT - creates new object)
setAnswers(prev => ({
  ...prev,
  [questionId]: newAnswer
}));
```

### Array Updates
```javascript
// Add item to array
setQuestions(prev => [...prev, newQuestion]);

// Remove item from array
setQuestions(prev => prev.filter(q => q.id !== questionId));

// Update item in array
setQuestions(prev => prev.map(q => 
  q.id === questionId ? { ...q, ...updates } : q
));
```

## Data Synchronization with Firebase

### Real-Time Updates

While most screens load data once, the AuthContext maintains real-time sync:

```javascript
// This listener stays active and updates when Firebase auth changes
const unsubscribe = onAuthStateChanged(auth, async (user) => {
  // Update global state when auth state changes
});

// Clean up listener when component unmounts
return unsubscribe;
```

### Manual Refresh Pattern

Most screens refresh data manually:

```javascript
// After creating new data
await addDoc(collection(db, 'exercises'), exerciseData);
loadExercises(); // Refresh the list

// After deleting data  
await deleteDoc(doc(db, 'exercises', exerciseId));
loadExercises(); // Refresh the list
```

### Optimistic Updates

Some operations update UI immediately then sync with server:

```javascript
// Update UI first (optimistic)
setExerciseName('');
setDuration('');

// Then save to Firebase
try {
  await addDoc(collection(db, 'exercises'), exerciseData);
  loadExercises(); // Confirm with fresh data
} catch (error) {
  // Revert UI changes if save failed
  setExerciseName(previousName);
  setDuration(previousDuration);
}
```

## Error State Management

### Common Error Handling Pattern

```javascript
const [error, setError] = useState(null);

const loadData = async () => {
  try {
    setError(null); // Clear previous errors
    // ... load data
  } catch (error) {
    setError(error.message);
    Alert.alert('Error', 'Failed to load data');
  }
};
```

### Loading State Management

```javascript
const [loading, setLoading] = useState(true);  // Initial load
const [submitting, setSubmitting] = useState(false); // Form submission

// Show different UI based on state
if (loading) {
  return <LoadingSpinner message="Loading..." />;
}

// Disable buttons during submission
<Button 
  title="Submit"
  loading={submitting}
  disabled={submitting}
  onPress={handleSubmit}
/>
```

## Navigation State

### Passing Data Between Screens

```javascript
// Navigate with parameters
navigation.navigate('ArticleDetail', { 
  article: selectedArticle 
});

// Receive parameters in destination screen
const { article } = route.params;
```

### Navigation State Updates

```javascript
// Replace current screen (no back button)
navigation.replace('Dashboard');

// Go back to previous screen
navigation.goBack();

// Reset navigation stack
navigation.reset({
  index: 0,
  routes: [{ name: 'Dashboard' }],
});
```

## Performance Considerations

### Preventing Unnecessary Re-renders

```javascript
// Use useEffect with dependencies to control when effects run
useEffect(() => {
  loadArticles();
}, []); // Empty array = run once on mount

useEffect(() => {
  loadUserExercises();
}, [user.uid]); // Run when user ID changes
```

### Memory Management

```javascript
useEffect(() => {
  // Set up listener
  const unsubscribe = onAuthStateChanged(auth, handleAuthChange);
  
  // Clean up when component unmounts
  return () => {
    unsubscribe();
  };
}, []);
```

## Common State Patterns Summary

### 1. Data Loading Pattern
```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

### 2. Form Input Pattern
```javascript
const [inputValue, setInputValue] = useState('');

<Input
  value={inputValue}
  onChangeText={setInputValue}
/>
```

### 3. Global State Access
```javascript
const { user, login, logout } = useAuth();
```

### 4. Navigation with Data
```javascript
navigation.navigate('ScreenName', { data: someData });
```

### 5. Firebase CRUD Operations
```javascript
// Create
await addDoc(collection(db, 'collection'), data);

// Read
const docs = await getDocs(collection(db, 'collection'));

// Update  
await updateDoc(doc(db, 'collection', id), updates);

// Delete
await deleteDoc(doc(db, 'collection', id));
```

## Debugging State Issues

### Common Tools
- `console.log()` to track state changes
- React DevTools to inspect component state
- Firebase Console to verify data changes

### Common Problems
1. **State not updating**: Check if you're mutating state directly
2. **Infinite re-renders**: Check useEffect dependencies
3. **Stale data**: Ensure you're refreshing after data changes
4. **Loading never ends**: Ensure setLoading(false) is in finally block

This state management system provides a clean separation between global auth state, local component state, and Firebase data synchronization, making the app predictable and maintainable.
