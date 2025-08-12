// Utility functions for seeding Firebase data
import { collection, doc, setDoc, addDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../config/firebase';

// Sample data
export const quizQuestions = [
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

export const recommendationMappings = [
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

export const exercises = [
  {
    name: 'Bodyweight Squats',
    recommendationCategory: 'Beginner Fitness Plan',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
    difficulty: 'Beginner',
    duration: '10-15 minutes',
    equipment: 'None',
    description: 'A foundational lower body exercise that builds strength and mobility.',
    instructions: 'Stand with feet shoulder-width apart, lower your body by bending your knees.',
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
    sets: '4',
    reps: '8-15',
    restTime: '2-3 minutes',
    category: 'hiit',
    muscleGroup: 'full_body',
    isActive: true
  }
];

// Seeding functions
export async function makeCurrentUserAdmin() {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user is currently logged in');
    }

    console.log('👑 Making current user admin...');
    await updateDoc(doc(db, 'users', currentUser.uid), {
      isAdmin: true
    });
    console.log('✅ Current user is now an admin! Please refresh the page.');
    
    return true;
  } catch (error) {
    console.error('❌ Error making user admin:', error);
    return false;
  }
}

export async function seedQuizQuestions() {
  console.log('📝 Seeding quiz questions...');
  
  for (const question of quizQuestions) {
    await setDoc(doc(db, 'quizQuestions', question.id), question);
    console.log(`✅ Added question: ${question.id}`);
  }
  
  console.log(`🎯 Successfully seeded ${quizQuestions.length} quiz questions!`);
}

export async function seedRecommendationMappings() {
  console.log('🎯 Seeding recommendation mappings...');
  
  for (const [index, mapping] of recommendationMappings.entries()) {
    await setDoc(doc(db, 'recommendationMappings', `mapping_${index}`), mapping);
    console.log(`✅ Added mapping: ${mapping.recommendation}`);
  }
  
  console.log(`🎯 Successfully seeded ${recommendationMappings.length} recommendation mappings!`);
}

export async function seedExercises() {
  console.log('💪 Seeding exercises...');
  
  for (const exercise of exercises) {
    const docRef = await addDoc(collection(db, 'exercises'), exercise);
    console.log(`✅ Added exercise: ${exercise.name} (ID: ${docRef.id})`);
  }
  
  console.log(`💪 Successfully seeded ${exercises.length} exercises!`);
}

// Main seeding function
export async function seedAllData() {
  try {
    console.log('🌱 Starting Firebase seeding process...');
    console.log('📱 Platform:', typeof window !== 'undefined' ? 'Web' : 'Native');
    console.log('🔥 Firebase auth user:', auth.currentUser?.email || 'None');
    console.log('🗄️ Database instance:', db ? 'Available' : 'Not available');
    
    console.log('\n📝 Seeding quiz questions...');
    await seedQuizQuestions();
    
    console.log('\n🎯 Seeding recommendation mappings...');
    await seedRecommendationMappings();
    
    console.log('\n💪 Seeding exercises...');
    await seedExercises();
    
    console.log('\n🎉 Firebase seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`   • ${quizQuestions.length} quiz questions`);
    console.log(`   • ${recommendationMappings.length} recommendation mappings`);
    console.log(`   • ${exercises.length} exercises`);
    console.log('🚀 Your app is now ready to use!');
    
    return true;
  } catch (error) {
    console.error('❌ Error seeding Firebase:', error);
    console.error('Error details:', error.message);
    console.error('Error stack:', error.stack);
    return false;
  }
}
