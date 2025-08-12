const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, serverTimestamp } = require('firebase/firestore');

// Firebase configuration - REPLACE WITH YOUR ACTUAL CONFIG
// 🔥 GET THESE VALUES FROM YOUR FIREBASE PROJECT SETTINGS
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample quiz questions
const quizQuestions = [
  {
    question: "What is your current fitness level?",
    options: [
      "Beginner - I'm new to fitness",
      "Intermediate - I exercise occasionally", 
      "Advanced - I work out regularly",
      "Expert - I'm very active"
    ],
    order: 1
  },
  {
    question: "What are your primary fitness goals?",
    options: [
      "Lose weight",
      "Build muscle", 
      "Improve endurance",
      "General health",
      "Sports performance"
    ],
    order: 2
  },
  {
    question: "How much time can you dedicate to exercise per week?",
    options: [
      "1-2 hours",
      "3-4 hours",
      "5-6 hours", 
      "7+ hours"
    ],
    order: 3
  },
  {
    question: "What type of exercise do you prefer?",
    options: [
      "Cardio (running, cycling)",
      "Strength training",
      "Flexibility (yoga, stretching)",
      "Mixed workouts",
      "Sports"
    ],
    order: 4
  },
  {
    question: "Do you have any physical limitations or injuries?",
    options: [
      "No limitations",
      "Minor limitations",
      "Some restrictions",
      "Significant limitations"
    ],
    order: 5
  }
];

// Sample recommendation mappings
const recommendationMappings = [
  {
    minScore: 0,
    maxScore: 5,
    recommendation: "Beginner Fitness Plan - Start with basic cardio and bodyweight exercises. Focus on building consistency and proper form. Include 20-30 minutes of walking or light cardio 3-4 times per week, plus basic strength exercises like push-ups, squats, and planks."
  },
  {
    minScore: 6,
    maxScore: 10,
    recommendation: "Intermediate Fitness Plan - Mix of cardio and strength training. Incorporate 30-45 minutes of moderate cardio 4-5 times per week, plus strength training 2-3 times per week. Focus on progressive overload and variety in your workouts."
  },
  {
    minScore: 11,
    maxScore: 15,
    recommendation: "Advanced Fitness Plan - Intensive strength and conditioning program. Include 45-60 minutes of high-intensity cardio 5-6 times per week, plus advanced strength training 3-4 times per week. Consider specialized programs like HIIT, CrossFit, or sports-specific training."
  }
];

// Sample articles
const articles = [
  {
    title: "The Importance of Warm-ups",
    excerpt: "Learn why warming up is crucial for your fitness routine and how to do it properly.",
    content: `Warming up before exercise is essential for preventing injuries and improving performance. A proper warm-up increases blood flow to your muscles, raises your body temperature, and prepares your cardiovascular system for the workout ahead.

A good warm-up should last 5-10 minutes and include:
- Light cardio (walking, jogging, cycling)
- Dynamic stretching
- Movement preparation exercises

Dynamic stretching involves moving your muscles and joints through their full range of motion. This is different from static stretching, which involves holding a position. Examples of dynamic stretches include arm circles, leg swings, and walking lunges.

The benefits of warming up include:
- Reduced risk of injury
- Improved performance
- Better range of motion
- Increased mental focus

Remember, your warm-up should be specific to the type of exercise you're about to do. For example, if you're going for a run, your warm-up should include movements that prepare your legs and cardiovascular system for running.`,
    imageUrl: null,
    videoUrl: null
  },
  {
    title: "Nutrition Basics for Fitness",
    excerpt: "Understanding the fundamentals of nutrition for optimal performance and recovery.",
    content: `Proper nutrition is the foundation of any successful fitness journey. Your body needs the right balance of macronutrients - proteins, carbohydrates, and fats - to fuel your workouts and support recovery.

Proteins are essential for building and repairing muscle tissue. Good sources include:
- Lean meats (chicken, turkey, fish)
- Eggs and dairy products
- Legumes and beans
- Plant-based proteins (tofu, tempeh)

Carbohydrates are your body's primary energy source, especially important for high-intensity workouts. Choose:
- Whole grains (brown rice, quinoa, oats)
- Fruits and vegetables
- Sweet potatoes and other starchy vegetables

Healthy fats are important for hormone production and nutrient absorption:
- Avocados and nuts
- Olive oil and coconut oil
- Fatty fish (salmon, tuna)

Timing your meals around your workouts is also important:
- Eat a light meal 2-3 hours before exercise
- Have a small snack 30-60 minutes before if needed
- Refuel within 30 minutes after your workout

Hydration is crucial - aim to drink water throughout the day and consider electrolyte replacement during longer or more intense workouts.`,
    imageUrl: null,
    videoUrl: null
  },
  {
    title: "Building a Consistent Workout Routine",
    excerpt: "Tips for creating and maintaining a sustainable fitness habit that fits your lifestyle.",
    content: `Consistency is key when it comes to achieving your fitness goals. Building a sustainable workout routine requires planning, commitment, and the right mindset.

Start by setting realistic goals. Instead of aiming to work out every day, start with 3-4 times per week. It's better to build a habit with fewer workouts than to burn out trying to do too much too soon.

Create a schedule that fits your lifestyle:
- Choose times when you have the most energy
- Consider your work schedule and family commitments
- Plan your workouts like important appointments

Make it convenient by:
- Preparing your workout clothes the night before
- Having a backup plan for bad weather
- Finding a gym or workout space close to home or work

Track your progress to stay motivated:
- Keep a workout journal
- Use a fitness app to log your sessions
- Take progress photos or measurements
- Celebrate small victories

Don't be afraid to adjust your routine as needed. Life happens, and your fitness routine should be flexible enough to accommodate changes in your schedule or energy levels.

Remember, consistency doesn't mean perfection. Missing a workout here and there is normal. What matters is getting back on track and maintaining the habit over the long term.`,
    imageUrl: null,
    videoUrl: null
  },
  {
    title: "Understanding Heart Rate Zones",
    excerpt: "Learn how to use heart rate training to optimize your workouts and track your fitness progress.",
    content: `Heart rate training is a powerful tool for optimizing your workouts and tracking your fitness progress. By understanding your heart rate zones, you can train more effectively and avoid overtraining.

There are five main heart rate zones:
- Zone 1 (50-60% of max HR): Very light activity, recovery
- Zone 2 (60-70% of max HR): Light activity, fat burning
- Zone 3 (70-80% of max HR): Moderate activity, aerobic fitness
- Zone 4 (80-90% of max HR): Hard activity, anaerobic threshold
- Zone 5 (90-100% of max HR): Maximum effort, sprint training

To calculate your maximum heart rate, use the formula: 220 - your age. However, this is just an estimate. For more accuracy, consider getting a professional assessment.

Most of your training should be in Zones 2 and 3, which build your aerobic base. Zone 4 and 5 workouts should be limited to 10-20% of your total training time to avoid overtraining.

Benefits of heart rate training include:
- More efficient workouts
- Better recovery
- Reduced risk of overtraining
- Measurable progress tracking

You can track your heart rate using:
- Heart rate monitors
- Fitness watches
- Smartphone apps
- Gym equipment with built-in monitors

Remember that heart rate can be affected by factors like stress, sleep, caffeine, and medications, so use it as one tool among many for monitoring your training.`,
    imageUrl: null,
    videoUrl: null
  }
];

async function initializeFirebase() {
  try {
    console.log('🚀 Initializing Firebase with sample data...\n');

    // Add quiz questions
    console.log('📝 Adding quiz questions...');
    for (const question of quizQuestions) {
      await addDoc(collection(db, 'quizQuestions'), {
        ...question,
        createdAt: serverTimestamp()
      });
    }
    console.log(`✅ Added ${quizQuestions.length} quiz questions\n`);

    // Add recommendation mappings
    console.log('🎯 Adding recommendation mappings...');
    for (const mapping of recommendationMappings) {
      await addDoc(collection(db, 'recommendationMappings'), {
        ...mapping,
        createdAt: serverTimestamp()
      });
    }
    console.log(`✅ Added ${recommendationMappings.length} recommendation mappings\n`);

    // Add articles
    console.log('📰 Adding articles...');
    for (const article of articles) {
      await addDoc(collection(db, 'articles'), {
        ...article,
        createdAt: serverTimestamp()
      });
    }
    console.log(`✅ Added ${articles.length} articles\n`);

    console.log('🎉 Firebase initialization complete!');
    console.log('\nNext steps:');
    console.log('1. Create a user account through the app');
    console.log('2. Set isAdmin: true for that user in Firestore');
    console.log('3. Test the app functionality');

  } catch (error) {
    console.error('❌ Error initializing Firebase:', error);
  }
}

// Run the initialization
initializeFirebase();
