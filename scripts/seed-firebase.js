#!/usr/bin/env node

/**
 * Firebase Seeding Script
 * This script populates Firestore with sample data for:
 * - Quiz questions
 * - Recommendation mappings 
 * - Exercise data
 * 
 * Run with: node scripts/seed-firebase.js
 */

const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  addDoc,
  getDocs,
  deleteDoc 
} = require('firebase/firestore');

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ9rkDmII3ri9duSONhctp_y6G1EVW0BY",
  authDomain: "endure-fitness-app.firebaseapp.com",
  projectId: "endure-fitness-app",
  storageBucket: "endure-fitness-app.firebasestorage.app",
  messagingSenderId: "324633677544",
  appId: "1:324633677544:web:02af871d5232a5f9b6835d",
  measurementId: "G-06TRDDSR31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample Quiz Questions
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

// Recommendation Mappings
const recommendationMappings = [
  {
    minScore: 0,
    maxScore: 8,
    recommendation: 'Beginner Fitness Plan',
    description: 'Perfect for those just starting their fitness journey. Focus on building habits, learning proper form, and gradually increasing activity levels.'
  },
  {
    minScore: 9,
    maxScore: 16,
    recommendation: 'Intermediate Fitness Plan',
    description: 'Ideal for those with some exercise experience. Includes more challenging movements and longer workout sessions.'
  },
  {
    minScore: 17,
    maxScore: 25,
    recommendation: 'Advanced Fitness Plan',
    description: 'Designed for experienced exercisers. Features complex movements, higher intensity, and advanced training techniques.'
  }
];

// Comprehensive Exercise Data
const exercises = [
  // Beginner Fitness Plan Exercises
  {
    name: 'Bodyweight Squats',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    difficulty: 'Beginner',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'A foundational lower body exercise that builds strength and mobility in your legs and glutes.',
    instructions: 'Stand with feet shoulder-width apart, lower your body by bending your knees and pushing your hips back, then return to standing position.',
    steps: [
      'Stand with feet shoulder-width apart, toes slightly turned out',
      'Keep your chest up and core engaged',
      'Lower your body by bending at the knees and hips',
      'Go down until your thighs are parallel to the floor',
      'Push through your heels to return to starting position',
      'Repeat for desired number of repetitions'
    ],
    tips: [
      'Keep your knees tracking over your toes',
      'Don\'t let your knees cave inward',
      'Keep your weight on your heels',
      'Maintain a neutral spine throughout the movement'
    ],
    commonMistakes: [
      'Knees caving inward',
      'Not going deep enough',
      'Leaning too far forward',
      'Rising up on toes'
    ],
    modifications: [
      'Chair-assisted squats for beginners',
      'Goblet squats with light weight for progression',
      'Wall squats for form practice'
    ],
    sets: '3',
    reps: '10-15',
    restTime: '60 seconds',
    safetyNotes: [
      'Stop if you feel pain in your knees or back',
      'Start with shallow squats if you have mobility limitations',
      'Warm up properly before exercising'
    ],
    progression: [
      'Increase repetitions gradually',
      'Add jump squats for power',
      'Progress to weighted squats'
    ],
    category: 'strength',
    muscleGroup: 'legs',
    createdAt: new Date(),
    isActive: true
  },
  {
    name: 'Modified Push-ups',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    difficulty: 'Beginner',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'An upper body strengthening exercise that can be modified to suit your current fitness level.',
    instructions: 'Perform push-ups from your knees or against a wall to build upper body strength progressively.',
    steps: [
      'Start in a modified plank position on your knees',
      'Place hands slightly wider than shoulder-width apart',
      'Keep your body in a straight line from head to knees',
      'Lower your chest toward the floor',
      'Push back up to starting position',
      'Keep your core engaged throughout'
    ],
    tips: [
      'Focus on quality over quantity',
      'Keep your core tight',
      'Control the movement both up and down',
      'Breathe out as you push up'
    ],
    commonMistakes: [
      'Sagging hips',
      'Flaring elbows too wide',
      'Not going down far enough',
      'Rushing the movement'
    ],
    modifications: [
      'Wall push-ups for easiest variation',
      'Incline push-ups using a bench',
      'Full push-ups as you get stronger'
    ],
    sets: '3',
    reps: '8-12',
    restTime: '60 seconds',
    safetyNotes: [
      'Don\'t push through wrist or shoulder pain',
      'Modify the angle if regular push-ups are too difficult',
      'Keep movements controlled'
    ],
    progression: [
      'Increase repetitions',
      'Progress to full push-ups',
      'Add variations like diamond push-ups'
    ],
    category: 'strength',
    muscleGroup: 'upper_body',
    createdAt: new Date(),
    isActive: true
  },
  {
    name: 'Plank Hold',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Core', 'Shoulders', 'Back'],
    difficulty: 'Beginner',
    duration: '5-10 minutes',
    equipment: 'None',
    description: 'A static core exercise that builds strength and stability throughout your entire midsection.',
    instructions: 'Hold a plank position to strengthen your core and improve posture.',
    steps: [
      'Start in a push-up position with forearms on the ground',
      'Keep your body in a straight line from head to heels',
      'Engage your core muscles',
      'Hold the position while breathing normally',
      'Keep your hips level, not sagging or raised',
      'Hold for the target time duration'
    ],
    tips: [
      'Focus on keeping your body straight',
      'Breathe normally, don\'t hold your breath',
      'Engage your glutes to help stabilize',
      'Keep your neck neutral'
    ],
    commonMistakes: [
      'Sagging hips',
      'Raising hips too high',
      'Holding breath',
      'Looking up instead of down'
    ],
    modifications: [
      'Knee plank for beginners',
      'Wall plank for easiest variation',
      'Side planks for variety'
    ],
    sets: '3',
    reps: 'Hold for 20-45 seconds',
    restTime: '60 seconds',
    safetyNotes: [
      'Stop if you feel lower back pain',
      'Start with shorter holds and build up',
      'Maintain proper form over duration'
    ],
    progression: [
      'Increase hold time gradually',
      'Add leg lifts or arm reaches',
      'Progress to single-arm or single-leg planks'
    ],
    category: 'core',
    muscleGroup: 'core',
    createdAt: new Date(),
    isActive: true
  },
  {
    name: 'Walking or Marching in Place',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Cardiovascular System', 'Legs'],
    difficulty: 'Beginner',
    duration: '15-20 minutes',
    equipment: 'None',
    description: 'A gentle cardiovascular exercise that improves heart health and builds endurance.',
    instructions: 'Walk in place or march with high knees to get your heart rate up and improve cardiovascular fitness.',
    steps: [
      'Stand tall with good posture',
      'Begin marching in place, lifting knees to hip height',
      'Swing arms naturally as you march',
      'Maintain a steady, comfortable pace',
      'Breathe rhythmically throughout',
      'Continue for the target duration'
    ],
    tips: [
      'Start slow and gradually increase pace',
      'Keep your core engaged',
      'Land softly on your feet',
      'Add arm movements for variety'
    ],
    commonMistakes: [
      'Stomping feet too hard',
      'Leaning forward',
      'Holding breath',
      'Starting too fast'
    ],
    modifications: [
      'Seated marching for limited mobility',
      'Add arm circles for upper body engagement',
      'Progress to actual walking outdoors'
    ],
    sets: '1',
    reps: '15-20 minutes continuous',
    restTime: 'As needed',
    safetyNotes: [
      'Stop if you feel dizzy or short of breath',
      'Stay hydrated',
      'Listen to your body'
    ],
    progression: [
      'Increase duration gradually',
      'Add intervals of faster marching',
      'Progress to outdoor walking'
    ],
    category: 'cardio',
    muscleGroup: 'full_body',
    createdAt: new Date(),
    isActive: true
  },

  // Intermediate Fitness Plan Exercises
  {
    name: 'Bulgarian Split Squats',
    recommendationCategory: 'Intermediate Fitness Plan',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
    difficulty: 'Intermediate',
    duration: '15-20 minutes',
    equipment: 'Bench or Chair',
    description: 'A unilateral leg exercise that improves balance, strength, and addresses muscle imbalances.',
    instructions: 'Perform single-leg squats with your rear foot elevated to challenge balance and leg strength.',
    steps: [
      'Stand 2-3 feet in front of a bench or chair',
      'Place the top of one foot behind you on the bench',
      'Lower your body until your front thigh is parallel to the floor',
      'Keep your torso upright and core engaged',
      'Push through your front heel to return to start',
      'Complete all reps on one leg before switching'
    ],
    tips: [
      'Keep most of your weight on your front leg',
      'Don\'t push off your back foot',
      'Maintain an upright torso',
      'Control the descent'
    ],
    commonMistakes: [
      'Leaning too far forward',
      'Putting too much weight on back leg',
      'Not going deep enough',
      'Using back foot to push off'
    ],
    modifications: [
      'Use bodyweight only to start',
      'Hold onto something for balance',
      'Add dumbbells when ready'
    ],
    sets: '3',
    reps: '10-12 each leg',
    restTime: '90 seconds',
    safetyNotes: [
      'Ensure the bench is stable',
      'Start with bodyweight only',
      'Focus on balance and control'
    ],
    progression: [
      'Add weight with dumbbells',
      'Increase range of motion',
      'Add tempo variations'
    ],
    category: 'strength',
    muscleGroup: 'legs',
    createdAt: new Date(),
    isActive: true
  },
  {
    name: 'Standard Push-ups',
    recommendationCategory: 'Intermediate Fitness Plan',
    targetMuscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    difficulty: 'Intermediate',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'Full push-ups that build upper body strength and core stability.',
    instructions: 'Perform push-ups from your toes with proper form to build upper body and core strength.',
    steps: [
      'Start in a plank position with hands under shoulders',
      'Keep your body in a straight line from head to heels',
      'Lower your chest toward the floor',
      'Push back up to starting position',
      'Keep core engaged throughout',
      'Maintain steady breathing'
    ],
    tips: [
      'Don\'t let your hips sag or pike up',
      'Keep elbows at 45-degree angle',
      'Lower until chest nearly touches ground',
      'Push through your whole hand'
    ],
    commonMistakes: [
      'Partial range of motion',
      'Sagging hips',
      'Flaring elbows too wide',
      'Holding breath'
    ],
    modifications: [
      'Incline push-ups if too difficult',
      'Knee push-ups as regression',
      'Diamond push-ups for progression'
    ],
    sets: '3',
    reps: '10-15',
    restTime: '60-90 seconds',
    safetyNotes: [
      'Stop if you feel wrist or shoulder pain',
      'Don\'t sacrifice form for repetitions',
      'Progress gradually'
    ],
    progression: [
      'Increase repetitions',
      'Add push-up variations',
      'Add weight with a backpack'
    ],
    category: 'strength',
    muscleGroup: 'upper_body',
    createdAt: new Date(),
    isActive: true
  },

  // Advanced Fitness Plan Exercises
  {
    name: 'Burpees',
    recommendationCategory: 'Advanced Fitness Plan',
    targetMuscles: ['Full Body', 'Cardiovascular System'],
    difficulty: 'Advanced',
    duration: '20-30 minutes',
    equipment: 'None',
    description: 'A high-intensity full-body exercise that combines strength training with cardiovascular conditioning.',
    instructions: 'Perform this explosive full-body movement to build strength, power, and cardiovascular endurance.',
    steps: [
      'Start standing with feet shoulder-width apart',
      'Squat down and place hands on the floor',
      'Jump feet back into a plank position',
      'Perform a push-up (optional)',
      'Jump feet back toward hands',
      'Explosively jump up with arms overhead',
      'Land softly and immediately begin next rep'
    ],
    tips: [
      'Maintain good form even when tired',
      'Land softly to protect your joints',
      'Keep your core engaged throughout',
      'Modify as needed to maintain quality'
    ],
    commonMistakes: [
      'Sagging during the plank portion',
      'Not fully extending during the jump',
      'Landing hard on feet',
      'Rushing through poor form'
    ],
    modifications: [
      'Step back instead of jumping',
      'Remove the push-up',
      'Step up instead of jumping at the end'
    ],
    sets: '4',
    reps: '8-15',
    restTime: '2-3 minutes',
    safetyNotes: [
      'High impact exercise - warm up thoroughly',
      'Modify if you have joint issues',
      'Stop if form breaks down significantly'
    ],
    progression: [
      'Increase repetitions',
      'Add variations like single-leg burpees',
      'Increase speed while maintaining form'
    ],
    category: 'hiit',
    muscleGroup: 'full_body',
    createdAt: new Date(),
    isActive: true
  },
  {
    name: 'Mountain Climbers',
    recommendationCategory: 'Advanced Fitness Plan',
    targetMuscles: ['Core', 'Shoulders', 'Legs', 'Cardiovascular System'],
    difficulty: 'Advanced',
    duration: '15-20 minutes',
    equipment: 'None',
    description: 'A dynamic cardio exercise that strengthens the core while providing cardiovascular benefits.',
    instructions: 'Alternate bringing knees to chest in a plank position to build core strength and endurance.',
    steps: [
      'Start in a plank position with hands under shoulders',
      'Keep your body in a straight line',
      'Bring right knee toward chest',
      'Quickly switch legs, bringing left knee to chest',
      'Continue alternating legs in a running motion',
      'Maintain plank position throughout'
    ],
    tips: [
      'Keep hips level throughout',
      'Land lightly on your feet',
      'Keep core tight',
      'Maintain steady breathing rhythm'
    ],
    commonMistakes: [
      'Raising hips too high',
      'Landing heavily',
      'Going too fast and losing form',
      'Not engaging core'
    ],
    modifications: [
      'Slow mountain climbers for beginners',
      'Hands on elevated surface',
      'Add sliders for extra challenge'
    ],
    sets: '4',
    reps: '30 seconds to 1 minute',
    restTime: '90 seconds',
    safetyNotes: [
      'Stop if you feel lower back pain',
      'Keep movements controlled',
      'Don\'t hold your breath'
    ],
    progression: [
      'Increase duration',
      'Increase speed while maintaining form',
      'Add cross-body mountain climbers'
    ],
    category: 'hiit',
    muscleGroup: 'core',
    createdAt: new Date(),
    isActive: true
  }
];

// Helper function to clear a collection
async function clearCollection(collectionName) {
  console.log(`🗑️  Clearing ${collectionName} collection...`);
  const querySnapshot = await getDocs(collection(db, collectionName));
  const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
  await Promise.all(deletePromises);
  console.log(`✅ Cleared ${querySnapshot.docs.length} documents from ${collectionName}`);
}

// Function to seed quiz questions
async function seedQuizQuestions() {
  console.log('📝 Seeding quiz questions...');
  
  for (const question of quizQuestions) {
    await setDoc(doc(db, 'quizQuestions', question.id), question);
    console.log(`✅ Added question: ${question.id}`);
  }
  
  console.log(`🎯 Successfully seeded ${quizQuestions.length} quiz questions!`);
}

// Function to seed recommendation mappings
async function seedRecommendationMappings() {
  console.log('🎯 Seeding recommendation mappings...');
  
  for (const [index, mapping] of recommendationMappings.entries()) {
    await setDoc(doc(db, 'recommendationMappings', `mapping_${index}`), mapping);
    console.log(`✅ Added mapping: ${mapping.recommendation}`);
  }
  
  console.log(`🎯 Successfully seeded ${recommendationMappings.length} recommendation mappings!`);
}

// Function to seed exercises
async function seedExercises() {
  console.log('💪 Seeding exercises...');
  
  for (const exercise of exercises) {
    const docRef = await addDoc(collection(db, 'exercises'), exercise);
    console.log(`✅ Added exercise: ${exercise.name} (ID: ${docRef.id})`);
  }
  
  console.log(`💪 Successfully seeded ${exercises.length} exercises!`);
}

// Main seeding function
async function seedFirestore() {
  try {
    console.log('🌱 Starting Firebase seeding process...\n');
    
    // Ask user if they want to clear existing data
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const clearData = await new Promise(resolve => {
      rl.question('Do you want to clear existing data first? (y/N): ', answer => {
        resolve(answer.toLowerCase().startsWith('y'));
      });
    });
    
    rl.close();
    
    if (clearData) {
      await clearCollection('quizQuestions');
      await clearCollection('recommendationMappings');
      await clearCollection('exercises');
      console.log('');
    }
    
    // Seed all collections
    await seedQuizQuestions();
    console.log('');
    
    await seedRecommendationMappings();
    console.log('');
    
    await seedExercises();
    console.log('');
    
    console.log('🎉 Firebase seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   • ${quizQuestions.length} quiz questions`);
    console.log(`   • ${recommendationMappings.length} recommendation mappings`);
    console.log(`   • ${exercises.length} exercises`);
    console.log('\n🚀 Your app is now ready to use!');
    
  } catch (error) {
    console.error('❌ Error seeding Firebase:', error);
    process.exit(1);
  }
}

// Run the seeding script
if (require.main === module) {
  seedFirestore().then(() => {
    process.exit(0);
  });
}

module.exports = { seedFirestore, exercises, quizQuestions, recommendationMappings };
