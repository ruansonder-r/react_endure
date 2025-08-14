# Firebase Collections Structure

## Collection Overview

### `exercises` - Exercise Library (Curated)
- **Purpose**: Stores curated/suggested exercises from admins
- **Access**: Read-only for users, admin can CRUD
- **Data Structure**:
```javascript
{
  name: "Push-ups",
  category: "Strength", 
  difficulty: "Beginner",
  description: "Upper body exercise...",
  instructions: "Step by step...",
  muscleGroups: ["chest", "shoulders", "triceps"],
  equipment: "None",
  sets: "3",
  reps: "10-15",
  restTime: "60 seconds",
  imageUrl: "https://...",
  videoUrl: "https://...",
  recommendation: "Beginner Strength Training",
  createdAt: Timestamp,
  userId: "admin_uid" // Only for admin-created exercises
}
```

### `userExercises` - User Logged Workouts
- **Purpose**: Stores exercises logged by individual users via Exercise Tracker
- **Access**: Users can only see/modify their own logged exercises
- **Data Structure**:
```javascript
{
  userId: "user_uid",
  exerciseName: "Push-ups",
  duration: "3 sets of 10 reps",
  createdAt: Timestamp,
  type: "logged",
  date: "2025-08-13", // YYYY-MM-DD format
  timestamp: 1692803400000, // Unix timestamp
  status: "completed"
}
```

### `currentExercise` - Active Workout State
- **Purpose**: Tracks user's current workout progress for step-by-step guidance
- **Access**: Users can only see/modify their own active workout
- **Document ID**: Uses `user.uid` as document ID
- **Data Structure**:
```javascript
{
  exerciseId: "exercise_doc_id",
  exerciseName: "Push-ups",
  currentStep: 2,
  totalSteps: 5,
  stats: {
    startTime: Timestamp,
    currentSet: 2,
    completedSets: 1,
    restTimeRemaining: 0,
    isResting: false,
    exerciseStarted: true,
    stepStartTime: Timestamp
  },
  lastUpdated: Timestamp,
  userId: "user_uid"
}
```

## Key Differences

| Collection | Purpose | User Access | Admin Access | Auto-Created |
|------------|---------|-------------|--------------|--------------|
| `exercises` | Exercise library | Read only | Full CRUD | Via seed data |
| `userExercises` | Logged workouts | Own data only | No access | On workout log |
| `currentExercise` | Active workout | Own data only | No access | On workout start |

## Firestore Security Rules

```javascript
// Exercise Library - Users read, admins write
match /exercises/{exerciseId} {
  allow read: if request.auth != null;
  allow write: if request.auth != null && isAdmin();
}

// User Logged Exercises - Users own data only
match /userExercises/{document=**} {
  allow read, write: if request.auth != null && 
    request.auth.uid == resource.data.userId;
  allow create: if request.auth != null && 
    request.auth.uid == request.resource.data.userId;
}

// Current Workout - Users own data only
match /currentExercise/{userId} {
  allow read, write: if request.auth != null && 
    request.auth.uid == userId;
}
```

## Usage Examples

### Adding Exercise to Library (Admin)
```javascript
// Via Admin Panel - adds to 'exercises' collection
await addDoc(collection(db, 'exercises'), exerciseData);
```

### Logging Workout (User)
```javascript
// Via Exercise Tracker - adds to 'userExercises' collection
await addDoc(collection(db, 'userExercises'), {
  userId: user.uid,
  exerciseName: "Running",
  duration: "30 minutes",
  // ... other fields
});
```

### Starting Guided Workout (User)
```javascript
// Via Workout Tracking - saves to 'currentExercise' collection
await setDoc(doc(db, 'currentExercise', user.uid), workoutState);
```
