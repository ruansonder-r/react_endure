# Firebase Integration Guide

This comprehensive guide explains how the Endure Fitness App integrates with Firebase services to provide authentication, real-time database functionality, and secure data management.

## Table of Contents
- [Firebase Setup and Configuration](#firebase-setup-and-configuration)
- [Authentication Flows and User Management](#authentication-flows-and-user-management)
- [Firestore Database Structure and Queries](#firestore-database-structure-and-queries)
- [Security Rules and Data Validation](#security-rules-and-data-validation)
- [Real-time Listeners and Subscriptions](#real-time-listeners-and-subscriptions)
- [File Storage and Media Handling](#file-storage-and-media-handling)
- [Firebase Deployment and Hosting](#firebase-deployment-and-hosting)

## Firebase Setup and Configuration

### Project Architecture
The app uses Firebase v9+ with modular SDK approach for better tree-shaking and performance.

```javascript
// src/config/firebase.js (created from template)
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### Configuration Files
- **`src/config/firebase.template.js`**: Template with placeholders (committed to git)
- **`src/config/firebase.js`**: Actual configuration (excluded from git)
- **`firebase.json`**: Firebase project configuration
- **`.firebaserc`**: Firebase project aliases

### Security Notice
> ⚠️ **Important**: The actual Firebase configuration files are excluded from version control for security. Developers must create their own Firebase project and configuration files from the provided templates.

**Setup Instructions**: See [`FIREBASE_SETUP_FOR_DEVELOPERS.md`](../FIREBASE_SETUP_FOR_DEVELOPERS.md) for detailed setup instructions.

## Authentication Flows and User Management

### Authentication Context Architecture

The app uses React Context for global authentication state management:

```javascript
// src/contexts/AuthContext.js
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Real-time auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUser({ ...user, ...userDoc.data() });
        } else {
          // Create new user profile
          const newUser = {
            uid: user.uid,
            email: user.email,
            isAdmin: false,
            createdAt: new Date(),
            lastQuizTaken: null,
            currentRecommendation: null
          };
          await setDoc(doc(db, 'users', user.uid), newUser);
          setUser({ ...user, ...newUser });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);
```

### Authentication Methods

#### Sign Up Flow
```javascript
const signup = async (email, password) => {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  // User profile automatically created by onAuthStateChanged listener
  return user;
};
```

#### Sign In Flow
```javascript
const login = async (email, password) => {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
};
```

#### Sign Out Flow
```javascript
const logout = () => {
  return signOut(auth);
};
```

### User Profile Management

**Automatic Profile Creation**: When a user signs up, a Firestore document is automatically created in the `users` collection with:
- Basic information (uid, email)
- Role assignment (isAdmin: false by default)
- Quiz and recommendation tracking fields
- Timestamps for audit purposes

**Profile Structure**:
```javascript
{
  uid: "firebase-user-id",
  email: "user@example.com",
  isAdmin: false,
  createdAt: Timestamp,
  lastQuizTaken: Timestamp | null,
  currentRecommendation: string | null,
  quizAnswers: object | undefined
}
```

### Authentication UI Implementation

The `AuthScreen` component provides a unified interface for both sign-in and sign-up:

```javascript
// src/screens/AuthScreen.js
const handleSubmit = async () => {
  if (!email || !password) {
    Alert.alert('Error', 'Please fill in all fields');
    return;
  }

  setLoading(true);
  try {
    if (isLogin) {
      await login(email, password);
    } else {
      await signup(email, password);
    }
  } catch (error) {
    Alert.alert('Error', error.message);
  } finally {
    setLoading(false);
  }
};
```

**Key Features**:
- Toggle between sign-in and sign-up modes
- Form validation and error handling
- Loading states during authentication
- Responsive design with glassmorphism effects

## Firestore Database Structure and Queries

### Collections Overview

The app uses five main Firestore collections:

#### 1. Users Collection (`users/{userId}`)
Stores user profiles and preferences.

```javascript
// Document structure
{
  uid: string,
  email: string,
  isAdmin: boolean,
  createdAt: Timestamp,
  lastQuizTaken: Timestamp,
  currentRecommendation: string,
  quizAnswers: {
    [questionId]: number // Answer index
  }
}
```

#### 2. Quiz Questions Collection (`quizQuestions/{questionId}`)
Contains fitness assessment questions.

```javascript
// Document structure
{
  id: string,
  question: string,
  options: string[],
  order: number,
  category: string,
  createdAt: Timestamp
}

// Example query
const loadQuizQuestions = async () => {
  const q = query(
    collection(db, 'quizQuestions'),
    orderBy('order', 'asc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```

#### 3. Recommendation Mappings Collection (`recommendationMappings/{mappingId}`)
Maps quiz scores to fitness recommendations.

```javascript
// Document structure
{
  minScore: number,
  maxScore: number,
  recommendation: string,
  createdAt: Timestamp
}

// Query for user's recommendation
const getRecommendation = async (totalScore) => {
  const q = query(
    collection(db, 'recommendationMappings'),
    where('minScore', '<=', totalScore),
    where('maxScore', '>=', totalScore)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs[0]?.data();
};
```

#### 4. Articles Collection (`articles/{articleId}`)
Fitness and health articles for users.

```javascript
// Document structure
{
  title: string,
  excerpt: string,
  content: string,
  imageUrl: string,
  videoUrl: string,
  author: string,
  readTime: string,
  createdAt: Timestamp
}

// Load articles query
const loadArticles = async () => {
  const q = query(
    collection(db, 'articles'),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```

#### 5. Exercises Collection (`exercises/{exerciseId}`)
User exercise logs and admin-created exercise templates.

```javascript
// Document structure
{
  userId: string, // User who created it (null for admin templates)
  exerciseName: string,
  duration: string,
  description: string,
  difficulty: string,
  recommendationCategory: string,
  createdAt: Timestamp
}

// User's personal exercises
const loadUserExercises = async (userId) => {
  const q = query(
    collection(db, 'exercises'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Exercises by recommendation category
const loadExercisesByCategory = async (category) => {
  const q = query(
    collection(db, 'exercises'),
    where('recommendationCategory', '==', category)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```

### Query Patterns

#### Common Query Operations
```javascript
// Create document with auto-generated ID
await addDoc(collection(db, 'exercises'), exerciseData);

// Create document with specific ID
await setDoc(doc(db, 'users', userId), userData);

// Read single document
const userDoc = await getDoc(doc(db, 'users', userId));
const userData = userDoc.exists() ? userDoc.data() : null;

// Update document
await updateDoc(doc(db, 'users', userId), {
  lastQuizTaken: new Date(),
  currentRecommendation: 'intermediate'
});

// Delete document
await deleteDoc(doc(db, 'exercises', exerciseId));
```

#### Compound Queries
```javascript
// Multiple conditions
const q = query(
  collection(db, 'exercises'),
  where('userId', '==', currentUserId),
  where('createdAt', '>=', startDate),
  orderBy('createdAt', 'desc'),
  limit(10)
);
```

### Data Indexes

The app uses the following Firestore indexes (defined in `firestore.indexes.json`):

```json
{
  "indexes": [
    {
      "collectionGroup": "exercises",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "ASCENDING" }
      ]
    }
  ]
}
```

### Fallback Data Strategy

When Firestore is empty or unavailable, the app falls back to local sample data:

```javascript
// ExerciseListScreen.js
const loadExercises = async () => {
  try {
    const exercisesSnapshot = await getDocs(exercisesQuery);
    const firestoreExercises = exercisesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    if (firestoreExercises.length === 0) {
      // Fallback to sample data
      const sampleExercises = getExercisesByCategory(recommendationName);
      setExercises(sampleExercises);
    } else {
      setExercises(firestoreExercises);
    }
  } catch (error) {
    // Error fallback
    const sampleExercises = getExercisesByCategory(recommendationName);
    setExercises(sampleExercises);
  }
};
```

## Security Rules and Data Validation

### Firestore Security Rules

The app implements comprehensive security rules in `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Authenticated users can read quiz questions
    // Only admins can modify them
    match /quizQuestions/{questionId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Same pattern for recommendation mappings
    match /recommendationMappings/{mappingId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Articles: read for all authenticated users, write for admins
    match /articles/{articleId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Exercises: Complex rules for user vs admin content
    match /exercises/{exerciseId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && (
        // Admin can create any exercise
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true ||
        // Regular users can create exercises with their userId
        request.resource.data.userId == request.auth.uid
      );
      allow update, delete: if request.auth != null && (
        // Admin can modify any exercise
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true ||
        // Users can modify their own exercises
        resource.data.userId == request.auth.uid
      );
    }
  }
}
```

### Security Rule Patterns

#### Authentication Requirement
All operations require authentication:
```javascript
allow read, write: if request.auth != null;
```

#### Owner-based Access
Users can only access their own data:
```javascript
allow read, write: if request.auth != null && request.auth.uid == userId;
```

#### Admin-only Operations
Critical data can only be modified by admins:
```javascript
allow write: if request.auth != null && 
  get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
```

#### Data Validation
Exercise creation validates ownership:
```javascript
allow create: if request.auth != null && 
  request.resource.data.userId == request.auth.uid;
```

### Role-Based Access Control

**User Roles**:
- **Regular Users**: Can read public content, manage their own exercises, take quizzes
- **Admin Users**: Can create/modify quiz questions, articles, recommendation mappings, and all exercises

**Admin Detection**:
The security rules check the `isAdmin` field in the user's Firestore document to determine permissions.

### Deployment Commands
```bash
# Deploy security rules
firebase deploy --only firestore:rules

# Deploy indexes
firebase deploy --only firestore:indexes

# Deploy both
firebase deploy --only firestore
```

## Real-time Listeners and Subscriptions

### Authentication State Listener

The app maintains a persistent connection to Firebase Auth to monitor authentication state changes:

```javascript
// AuthContext.js - Runs once when app starts
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (user) {
      // User signed in - fetch profile data
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      setUser({ ...user, ...userDoc.data() });
    } else {
      // User signed out
      setUser(null);
    }
    setLoading(false);
  });

  // Cleanup function to unsubscribe when component unmounts
  return unsubscribe;
}, []);
```

**Benefits**:
- Automatic logout detection across browser tabs
- Immediate response to authentication changes
- Seamless user experience during token refresh

### Data Fetching Patterns

While the app doesn't use real-time Firestore listeners extensively, it implements efficient data loading patterns:

#### On-Demand Loading
Most screens load data when they mount and refresh as needed:

```javascript
// ExerciseTrackerScreen.js
const loadExercises = async () => {
  try {
    const q = query(
      collection(db, 'exercises'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const exercisesData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setExercises(exercisesData);
  } catch (error) {
    console.error('Error loading exercises:', error);
  }
};

// Load exercises when component mounts
useEffect(() => {
  loadExercises();
}, []);

// Refresh after adding new exercise
const handleLogExercise = async () => {
  // ... create exercise logic
  loadExercises(); // Refresh the list
};
```

#### Manual Refresh Pattern
The app uses manual refresh instead of real-time updates to:
- Reduce Firestore read costs
- Provide predictable user experience
- Maintain simple state management

### Potential Real-time Enhancements

For future development, consider implementing real-time listeners for:

#### Real-time Exercise Updates
```javascript
// Example: Real-time exercise updates
useEffect(() => {
  const q = query(
    collection(db, 'exercises'),
    where('userId', '==', user.uid),
    orderBy('createdAt', 'desc')
  );
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const exercisesData = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setExercises(exercisesData);
  });

  return unsubscribe;
}, [user.uid]);
```

#### Real-time Article Updates
```javascript
// Example: Real-time article updates for admin
useEffect(() => {
  if (!user?.isAdmin) return;
  
  const q = query(
    collection(db, 'articles'),
    orderBy('createdAt', 'desc')
  );
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const articlesData = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setArticles(articlesData);
  });

  return unsubscribe;
}, [user?.isAdmin]);
```

### Current State Management Approach

The app currently uses a "fetch-on-demand" pattern with local state:

```javascript
// Common pattern across screens
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  loadData();
}, []);

const loadData = async () => {
  try {
    setLoading(true);
    const result = await getDocs(collection(db, 'collectionName'));
    setData(result.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
```

**Advantages**:
- Simple to understand and debug
- Lower Firestore costs (no persistent connections)
- Explicit data refresh points
- Better offline handling with fallback data

**Trade-offs**:
- Manual refresh required for new data
- Potential stale data if user stays on screen long-term
- Multiple users won't see each other's changes immediately

## File Storage and Media Handling

### Current Implementation

The app currently handles media through external URLs stored in Firestore documents:

```javascript
// Article with media
{
  title: "HIIT Training Guide",
  content: "High intensity interval training...",
  imageUrl: "https://example.com/hiit-image.jpg", // External URL
  videoUrl: "https://youtube.com/watch?v=abc123",  // External URL
  createdAt: Timestamp
}
```

**Current Approach**:
- External image/video URLs stored as strings
- No file upload functionality implemented
- Media referenced from external sources (CDNs, YouTube, etc.)

### Future Firebase Storage Integration

To implement Firebase Storage for media uploads, follow this approach:

#### 1. Initialize Storage
```javascript
// src/config/firebase.js
import { getStorage } from 'firebase/storage';

export const storage = getStorage(app);
```

#### 2. Upload Implementation
```javascript
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const uploadImage = async (file, path) => {
  const storageRef = ref(storage, path);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
};

// Usage in admin screens
const handleImageUpload = async (imageFile) => {
  const imagePath = `articles/${Date.now()}_${imageFile.name}`;
  const imageUrl = await uploadImage(imageFile, imagePath);
  
  // Save article with Firebase Storage URL
  await addDoc(collection(db, 'articles'), {
    title,
    content,
    imageUrl, // Now a Firebase Storage URL
    createdAt: new Date()
  });
};
```

#### 3. Storage Security Rules
```javascript
// storage.rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /articles/{imageId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    match /user_uploads/{userId}/{fileName} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

#### 4. File Management
```javascript
// Delete unused files
import { deleteObject, ref } from 'firebase/storage';

const deleteImage = async (imageUrl) => {
  // Extract path from Firebase Storage URL
  const imagePath = extractPathFromUrl(imageUrl);
  const imageRef = ref(storage, imagePath);
  await deleteObject(imageRef);
};
```

## Firebase Deployment and Hosting

### Project Configuration

The app uses Firebase CLI for deployment management:

```json
// firebase.json
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}
```

```json
// .firebaserc
{
  "projects": {
    "default": "your-project-id"
  }
}
```

### Data Seeding and Initialization

#### Automated Seeding
```bash
# Initialize sample data (after setting up firebase config)
npm run init-firebase

# Or manually seed data
node scripts/seed-firebase.js
```

#### Manual Seeding
For developers who prefer manual data entry:
- Follow instructions in `scripts/manual-seed-guide.md`
- Add data directly through Firebase Console
- Ensures understanding of data structure

### Deployment Commands

#### Development Workflow
```bash
# Deploy Firestore rules and indexes
firebase deploy --only firestore

# Deploy only rules
firebase deploy --only firestore:rules

# Deploy only indexes
firebase deploy --only firestore:indexes
```

#### Production Deployment
```bash
# Deploy everything
firebase deploy

# Deploy with specific project
firebase deploy --project production
```

### Environment Management

#### Multiple Environments
```json
// .firebaserc (multiple projects)
{
  "projects": {
    "development": "your-dev-project-id",
    "staging": "your-staging-project-id", 
    "production": "your-prod-project-id"
  }
}
```

```bash
# Switch between environments
firebase use development
firebase use production

# Deploy to specific environment
firebase deploy --only firestore --project production
```

#### Environment-specific Configuration
Create separate Firebase config files for different environments:

```javascript
// src/config/firebase.dev.js
// src/config/firebase.staging.js  
// src/config/firebase.prod.js

// Import based on environment
const firebaseConfig = process.env.NODE_ENV === 'production' 
  ? require('./firebase.prod.js')
  : require('./firebase.dev.js');
```

### Backup and Recovery

#### Firestore Export
```bash
# Export all collections
gcloud firestore export gs://your-bucket/backup-folder

# Export specific collections  
gcloud firestore export gs://your-bucket/backup-folder --collection-ids=users,articles
```

#### Firestore Import
```bash
# Import from backup
gcloud firestore import gs://your-bucket/backup-folder
```

### Monitoring and Analytics

#### Firebase Console Features
- **Authentication**: Monitor user sign-ups and authentication usage
- **Firestore**: Query performance, read/write operations, storage usage
- **Usage Metrics**: API calls, bandwidth, storage consumption

#### Performance Monitoring (Optional)
```javascript
// Add Performance Monitoring
import { getPerformance } from 'firebase/performance';

const perf = getPerformance(app);
// Automatic monitoring enabled
```

### Production Considerations

#### Security Checklist
- ✅ Security rules deployed and tested
- ✅ API keys restricted to specific domains
- ✅ Firebase App Check enabled (for production)
- ✅ Admin users properly configured
- ✅ No test/debug code in production builds

#### Performance Optimization
- Use Firestore composite indexes for complex queries
- Implement pagination for large data sets
- Cache frequently accessed data
- Optimize security rule lookups

#### Cost Management
- Monitor read/write operations
- Use Firestore query limits
- Implement data retention policies
- Consider Firestore pricing tiers

---

## Quick Reference

### Essential Commands
```bash
# Setup
cp src/config/firebase.template.js src/config/firebase.js
# Edit with your Firebase config

# Deploy
firebase deploy --only firestore

# Seed data
npm run init-firebase
```

### Key Files
- `src/config/firebase.js` - Firebase configuration
- `firestore.rules` - Security rules
- `firestore.indexes.json` - Database indexes
- `src/contexts/AuthContext.js` - Authentication logic
- `firebase.json` - Firebase project config

### Support Resources
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- Project's [`FIREBASE_SETUP_FOR_DEVELOPERS.md`](../FIREBASE_SETUP_FOR_DEVELOPERS.md) for setup guide
- [`SECURITY.md`](../SECURITY.md) for security guidelines
