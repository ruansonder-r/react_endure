/**
 * Browser-based Firebase Seeding Script
 * 
 * Instructions:
 * 1. Open your React Native app in the browser (npm run web)
 * 2. Login to your app (so you have authentication)
 * 3. Open browser developer tools (F12)
 * 4. Go to Console tab
 * 5. Copy and paste this entire script
 * 6. Press Enter to run
 * 
 * This will populate your Firestore with sample data.
 */

console.log('🌱 Starting Browser-based Firebase Seeding...');

// Import Firebase functions (these should be available in your app)
// First, let's try to access Firebase from the global scope
let firebase, db;
try {
  // Try different ways to access Firebase
  firebase = window.firebase || window.Firebase;
  if (!firebase && window.expo && window.expo.modules && window.expo.modules.Firebase) {
    firebase = window.expo.modules.Firebase;
  }
  
  // Try to get db from various possible locations
  db = window.db || (firebase && firebase.db) || (window.firebaseDb);
  
  if (!db && window.__FIREBASE_DEFAULTS__) {
    console.log('Please make sure you are logged into the app first, then try again');
  }
} catch (error) {
  console.error('Error accessing Firebase:', error);
}

if (!db || !collection) {
  console.error('❌ Firebase not available. Make sure you are running this in your React Native web app.');
  throw new Error('Firebase not available');
}

// Sample data
const quizQuestions = [
  {
    id: 'fitness_level',
    question: 'How would you describe your current fitness level?',
    options: [
      'Complete beginner - I rarely exercise',
      'Beginner - I exercise occasionally',
      'Intermediate - I exercise 2-3 times per week',
      'Advanced - I exercise 4+ times per week',
      'Expert - I train intensively and regularly'
    ],
    order: 1,
    category: 'fitness_assessment'
  },
  {
    id: 'exercise_experience',
    question: 'How much experience do you have with structured workouts?',
    options: [
      'None - I\'m completely new to structured exercise',
      'Limited - I\'ve done some basic workouts',
      'Some experience - I know basic exercises and form',
      'Experienced - I\'m comfortable with various exercises',
      'Very experienced - I can design my own programs'
    ],
    order: 2,
    category: 'fitness_assessment'
  },
  {
    id: 'time_availability',
    question: 'How much time can you dedicate to exercise per session?',
    options: [
      '15-20 minutes',
      '20-30 minutes', 
      '30-45 minutes',
      '45-60 minutes',
      '60+ minutes'
    ],
    order: 3,
    category: 'fitness_assessment'
  },
  {
    id: 'fitness_goals',
    question: 'What is your primary fitness goal?',
    options: [
      'Build basic fitness and establish habits',
      'Lose weight and improve cardio',
      'Build muscle and strength',
      'Improve athletic performance',
      'Maintain current fitness level'
    ],
    order: 4,
    category: 'fitness_assessment'
  },
  {
    id: 'exercise_intensity',
    question: 'What intensity of exercise do you prefer?',
    options: [
      'Low intensity - gentle and easy pace',
      'Light to moderate - some challenge but manageable',
      'Moderate - noticeable effort and some fatigue',
      'High - challenging and pushing limits',
      'Very high - maximum effort and intensity'
    ],
    order: 5,
    category: 'fitness_assessment'
  }
];

const recommendationMappings = [
  {
    minScore: 0,
    maxScore: 8,
    recommendation: 'Beginner Fitness Plan',
    description: 'Perfect for those just starting their fitness journey.'
  },
  {
    minScore: 9,
    maxScore: 16,
    recommendation: 'Intermediate Fitness Plan',
    description: 'Ideal for those with some exercise experience.'
  },
  {
    minScore: 17,
    maxScore: 25,
    recommendation: 'Advanced Fitness Plan',
    description: 'Designed for experienced exercisers.'
  }
];

const exercises = [
  {
    name: 'Bodyweight Squats',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    difficulty: 'Beginner',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'A foundational lower body exercise that builds strength and mobility.',
    instructions: 'Stand with feet shoulder-width apart, lower your body by bending your knees.',
    sets: '3',
    reps: '10-15',
    restTime: '60 seconds',
    category: 'strength',
    muscleGroup: 'legs',
    isActive: true
  },
  {
    name: 'Modified Push-ups',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    difficulty: 'Beginner',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'An upper body strengthening exercise for beginners.',
    instructions: 'Perform push-ups from your knees to build upper body strength.',
    sets: '3',
    reps: '8-12',
    restTime: '60 seconds',
    category: 'strength',
    muscleGroup: 'upper_body',
    isActive: true
  },
  {
    name: 'Plank Hold',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Core', 'Shoulders', 'Back'],
    difficulty: 'Beginner',
    duration: '5-10 minutes',
    equipment: 'None',
    description: 'A static core exercise that builds stability.',
    instructions: 'Hold a plank position to strengthen your core.',
    sets: '3',
    reps: 'Hold for 20-45 seconds',
    restTime: '60 seconds',
    category: 'core',
    muscleGroup: 'core',
    isActive: true
  },
  {
    name: 'Bulgarian Split Squats',
    recommendationCategory: 'Intermediate Fitness Plan',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    difficulty: 'Intermediate',
    duration: '15-20 minutes',
    equipment: 'Bench or Chair',
    description: 'A unilateral leg exercise that improves balance and strength.',
    instructions: 'Perform single-leg squats with rear foot elevated.',
    sets: '3',
    reps: '10-12 each leg',
    restTime: '90 seconds',
    category: 'strength',
    muscleGroup: 'legs',
    isActive: true
  },
  {
    name: 'Burpees',
    recommendationCategory: 'Advanced Fitness Plan',
    targetMuscles: ['Full Body', 'Cardiovascular System'],
    difficulty: 'Advanced',
    duration: '20-30 minutes',
    equipment: 'None',
    description: 'A high-intensity full-body exercise.',
    instructions: 'Perform explosive full-body movement for strength and cardio.',
    sets: '4',
    reps: '8-15',
    restTime: '2-3 minutes',
    category: 'hiit',
    muscleGroup: 'full_body',
    isActive: true
  }
];

// Seeding functions
async function seedData() {
  try {
    console.log('📝 Seeding quiz questions...');
    for (const question of quizQuestions) {
      await setDoc(doc(db, 'quizQuestions', question.id), question);
      console.log(`✅ Added question: ${question.id}`);
    }
    
    console.log('🎯 Seeding recommendation mappings...');
    for (const [index, mapping] of recommendationMappings.entries()) {
      await setDoc(doc(db, 'recommendationMappings', `mapping_${index}`), mapping);
      console.log(`✅ Added mapping: ${mapping.recommendation}`);
    }
    
    console.log('💪 Seeding exercises...');
    for (const exercise of exercises) {
      const docRef = await addDoc(collection(db, 'exercises'), exercise);
      console.log(`✅ Added exercise: ${exercise.name}`);
    }
    
    console.log('🎉 Seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`   • ${quizQuestions.length} quiz questions`);
    console.log(`   • ${recommendationMappings.length} recommendation mappings`);
    console.log(`   • ${exercises.length} exercises`);
    
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
}

// Run the seeding
seedData();
