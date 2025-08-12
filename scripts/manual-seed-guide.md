# Manual Firebase Seeding Guide

Since the automated script requires admin credentials, here's how to manually add the data to your Firebase console:

## 1. Quiz Questions Collection

Go to your Firebase Console → Firestore Database → Create collection named `quizQuestions`

Add these documents with their IDs:

### Document ID: `fitness_level`
```json
{
  "id": "fitness_level",
  "question": "How would you describe your current fitness level?",
  "options": [
    "Complete beginner - I rarely exercise",
    "Beginner - I exercise occasionally", 
    "Intermediate - I exercise 2-3 times per week",
    "Advanced - I exercise 4+ times per week",
    "Expert - I train intensively and regularly"
  ],
  "order": 1,
  "category": "fitness_assessment"
}
```

### Document ID: `exercise_experience`
```json
{
  "id": "exercise_experience",
  "question": "How much experience do you have with structured workouts?",
  "options": [
    "None - I'm completely new to structured exercise",
    "Limited - I've done some basic workouts",
    "Some experience - I know basic exercises and form",
    "Experienced - I'm comfortable with various exercises",
    "Very experienced - I can design my own programs"
  ],
  "order": 2,
  "category": "fitness_assessment"
}
```

### Document ID: `time_availability`
```json
{
  "id": "time_availability",
  "question": "How much time can you dedicate to exercise per session?",
  "options": [
    "15-20 minutes",
    "20-30 minutes",
    "30-45 minutes", 
    "45-60 minutes",
    "60+ minutes"
  ],
  "order": 3,
  "category": "fitness_assessment"
}
```

### Document ID: `fitness_goals`
```json
{
  "id": "fitness_goals",
  "question": "What is your primary fitness goal?",
  "options": [
    "Build basic fitness and establish habits",
    "Lose weight and improve cardio",
    "Build muscle and strength",
    "Improve athletic performance",
    "Maintain current fitness level"
  ],
  "order": 4,
  "category": "fitness_assessment"
}
```

### Document ID: `exercise_intensity`
```json
{
  "id": "exercise_intensity", 
  "question": "What intensity of exercise do you prefer?",
  "options": [
    "Low intensity - gentle and easy pace",
    "Light to moderate - some challenge but manageable",
    "Moderate - noticeable effort and some fatigue",
    "High - challenging and pushing limits",
    "Very high - maximum effort and intensity"
  ],
  "order": 5,
  "category": "fitness_assessment"
}
```

## 2. Recommendation Mappings Collection

Create collection named `recommendationMappings`

### Document ID: `mapping_0`
```json
{
  "minScore": 0,
  "maxScore": 8,
  "recommendation": "Beginner Fitness Plan",
  "description": "Perfect for those just starting their fitness journey. Focus on building habits, learning proper form, and gradually increasing activity levels."
}
```

### Document ID: `mapping_1`
```json
{
  "minScore": 9,
  "maxScore": 16,
  "recommendation": "Intermediate Fitness Plan", 
  "description": "Ideal for those with some exercise experience. Includes more challenging movements and longer workout sessions."
}
```

### Document ID: `mapping_2`
```json
{
  "minScore": 17,
  "maxScore": 25,
  "recommendation": "Advanced Fitness Plan",
  "description": "Designed for experienced exercisers. Features complex movements, higher intensity, and advanced training techniques."
}
```

## 3. Exercises Collection

Create collection named `exercises` and add these documents (use auto-generated IDs):

### Beginner Exercise 1: Bodyweight Squats
```json
{
  "name": "Bodyweight Squats",
  "recommendationCategory": "Beginner Fitness Plan",
  "targetMuscles": ["Quadriceps", "Glutes", "Hamstrings"],
  "difficulty": "Beginner",
  "duration": "10-15 minutes",
  "equipment": "None",
  "description": "A foundational lower body exercise that builds strength and mobility in your legs and glutes.",
  "instructions": "Stand with feet shoulder-width apart, lower your body by bending your knees and pushing your hips back, then return to standing position.",
  "steps": [
    "Stand with feet shoulder-width apart, toes slightly turned out",
    "Keep your chest up and core engaged",
    "Lower your body by bending at the knees and hips",
    "Go down until your thighs are parallel to the floor",
    "Push through your heels to return to starting position",
    "Repeat for desired number of repetitions"
  ],
  "tips": [
    "Keep your knees tracking over your toes",
    "Don't let your knees cave inward",
    "Keep your weight on your heels",
    "Maintain a neutral spine throughout the movement"
  ],
  "sets": "3",
  "reps": "10-15",
  "restTime": "60 seconds",
  "category": "strength",
  "muscleGroup": "legs",
  "isActive": true
}
```

### Beginner Exercise 2: Modified Push-ups
```json
{
  "name": "Modified Push-ups",
  "recommendationCategory": "Beginner Fitness Plan",
  "targetMuscles": ["Chest", "Shoulders", "Triceps", "Core"],
  "difficulty": "Beginner",
  "duration": "10-15 minutes",
  "equipment": "None",
  "description": "An upper body strengthening exercise that can be modified to suit your current fitness level.",
  "instructions": "Perform push-ups from your knees or against a wall to build upper body strength progressively.",
  "steps": [
    "Start in a modified plank position on your knees",
    "Place hands slightly wider than shoulder-width apart",
    "Keep your body in a straight line from head to knees",
    "Lower your chest toward the floor",
    "Push back up to starting position",
    "Keep your core engaged throughout"
  ],
  "tips": [
    "Focus on quality over quantity",
    "Keep your core tight",
    "Control the movement both up and down",
    "Breathe out as you push up"
  ],
  "sets": "3",
  "reps": "8-12",
  "restTime": "60 seconds",
  "category": "strength",
  "muscleGroup": "upper_body",
  "isActive": true
}
```

### Beginner Exercise 3: Plank Hold
```json
{
  "name": "Plank Hold",
  "recommendationCategory": "Beginner Fitness Plan", 
  "targetMuscles": ["Core", "Shoulders", "Back"],
  "difficulty": "Beginner",
  "duration": "5-10 minutes",
  "equipment": "None",
  "description": "A static core exercise that builds strength and stability throughout your entire midsection.",
  "instructions": "Hold a plank position to strengthen your core and improve posture.",
  "steps": [
    "Start in a push-up position with forearms on the ground",
    "Keep your body in a straight line from head to heels",
    "Engage your core muscles",
    "Hold the position while breathing normally",
    "Keep your hips level, not sagging or raised",
    "Hold for the target time duration"
  ],
  "tips": [
    "Focus on keeping your body straight",
    "Breathe normally, don't hold your breath",
    "Engage your glutes to help stabilize",
    "Keep your neck neutral"
  ],
  "sets": "3",
  "reps": "Hold for 20-45 seconds",
  "restTime": "60 seconds",
  "category": "core",
  "muscleGroup": "core",
  "isActive": true
}
```

## Quick Copy-Paste Method

You can also copy the entire data objects from the `/scripts/seed-firebase.js` file and paste them directly into the Firebase console as JSON.

## Alternative: Use Firebase Console Import

1. Go to Firebase Console → Firestore Database
2. Click on the three dots menu → Import data
3. Create JSON files with the data structure
4. Import them directly

This will populate your Firestore with all the necessary data for the quiz, recommendations, and exercises to work properly!
