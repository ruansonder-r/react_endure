// Sample exercise data for testing and development
// In production, this data would come from Firestore

export const sampleExercises = [
  // Beginner Fitness Plan Exercises
  {
    id: 'beginner_1',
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
    ]
  },
  {
    id: 'beginner_2',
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
    ]
  },
  {
    id: 'beginner_3',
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
    ]
  },

  // Intermediate Fitness Plan Exercises
  {
    id: 'intermediate_1',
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
    ]
  },

  // Advanced Fitness Plan Exercises
  {
    id: 'advanced_1',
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
    ]
  }
];

// Helper function to get exercises by recommendation category
export const getExercisesByCategory = (category) => {
  return sampleExercises.filter(exercise => 
    exercise.recommendationCategory === category
  );
};

// Helper function to get all available categories
export const getAvailableCategories = () => {
  return [...new Set(sampleExercises.map(exercise => exercise.recommendationCategory))];
};
