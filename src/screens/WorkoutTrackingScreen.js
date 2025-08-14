import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, Image, Platform } from 'react-native';
import { collection, doc, setDoc, getDoc, updateDoc, deleteDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import GlassyButton from '../components/GlassyButton';
import { LinearGradient } from 'expo-linear-gradient';

const WorkoutTrackingScreen = ({ route, navigation }) => {
  const { exercise: routeExercise } = route.params;
  const { user } = useAuth();
  
  const [exercise, setExercise] = useState(routeExercise);
  const [loading, setLoading] = useState(true);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [workoutStats, setWorkoutStats] = useState({
    startTime: new Date(),
    currentSet: 1,
    completedSets: 0,
    restTimeRemaining: 0,
    isResting: false,
    exerciseStarted: false,
    stepStartTime: new Date()
  });
  const [timer, setTimer] = useState(0);
  const [restTimer, setRestTimer] = useState(0);

  // Get exercise steps (either from steps array or create from instructions)
  const getExerciseSteps = () => {
    if (exercise.steps && Array.isArray(exercise.steps)) {
      return exercise.steps;
    }
    
    // If no steps, create from instructions
    if (exercise.instructions) {
      return exercise.instructions.split('\n').filter(step => step.trim());
    }
    
    // Fallback steps
    return [
      'Get into starting position',
      'Perform the exercise with proper form',
      'Complete the recommended repetitions',
      'Rest between sets as needed'
    ];
  };

  const steps = getExerciseSteps();
  const totalSteps = steps.length;

  useEffect(() => {
    initializeWorkout();
    
    return () => {
      // Clean up timers
      clearInterval(timer);
      clearInterval(restTimer);
    };
  }, []);

  const initializeWorkout = async () => {
    setLoading(true);
    
    // If we only have basic exercise data (from continue workout), load full exercise details
    if (!exercise.description || !exercise.instructions) {
      await loadFullExerciseData();
    }
    
    await loadCurrentWorkout();
    startWorkoutTimer();
    setLoading(false);
  };

  const loadFullExerciseData = async () => {
    try {
      // Try to find the exercise in the exercises collection
      const exercisesQuery = query(
        collection(db, 'exercises'), 
        where('name', '==', exercise.name)
      );
      const exerciseSnapshot = await getDocs(exercisesQuery);
      
      if (!exerciseSnapshot.empty) {
        const fullExerciseData = exerciseSnapshot.docs[0].data();
        setExercise({
          ...exercise,
          ...fullExerciseData,
          id: exerciseSnapshot.docs[0].id
        });
      }
    } catch (error) {
      console.error('Error loading full exercise data:', error);
    }
  };

  useEffect(() => {
    // Update Firebase whenever workout stats change
    if (workoutStats.exerciseStarted) {
      saveCurrentWorkout();
    }
  }, [currentStep, workoutStats]);

  const startWorkoutTimer = () => {
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    setTimer(interval);
  };

  const loadCurrentWorkout = async () => {
    try {
      const workoutDoc = await getDoc(doc(db, 'currentExercise', user.uid));
      if (workoutDoc.exists()) {
        const data = workoutDoc.data();
        if (data.exerciseId === exercise.id) {
          setCurrentStep(data.currentStep || 0);
          setWorkoutStats({
            ...workoutStats,
            ...data.stats,
            exerciseStarted: true
          });
        }
      }
    } catch (error) {
      console.error('Error loading current workout:', error);
    }
  };

  const saveCurrentWorkout = async () => {
    try {
      await setDoc(doc(db, 'currentExercise', user.uid), {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        currentStep,
        totalSteps,
        stats: workoutStats,
        lastUpdated: new Date(),
        userId: user.uid
      });
    } catch (error) {
      console.error('Error saving current workout:', error);
    }
  };

  const startExercise = () => {
    setWorkoutStats({
      ...workoutStats,
      exerciseStarted: true,
      startTime: new Date(),
      stepStartTime: new Date()
    });
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setWorkoutStats({
        ...workoutStats,
        stepStartTime: new Date()
      });
    } else {
      completeSet();
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setWorkoutStats({
        ...workoutStats,
        stepStartTime: new Date()
      });
    }
  };

  const completeSet = () => {
    const targetSets = parseInt(exercise.sets) || 3;
    const newCompletedSets = workoutStats.completedSets + 1;
    
    if (newCompletedSets >= targetSets) {
      // Exercise complete
      completeExercise();
    } else {
      // Start rest period
      startRestPeriod(newCompletedSets);
    }
  };

  const startRestPeriod = (completedSets) => {
    const restTime = parseInt(exercise.restTime?.replace(/\D/g, '')) || 60; // Extract seconds
    
    setWorkoutStats({
      ...workoutStats,
      completedSets,
      currentSet: completedSets + 1,
      isResting: true,
      restTimeRemaining: restTime
    });
    
    // Reset to first step for next set
    setCurrentStep(0);
    
    // Start rest timer
    const restInterval = setInterval(() => {
      setWorkoutStats(prev => {
        if (prev.restTimeRemaining <= 1) {
          clearInterval(restInterval);
          return {
            ...prev,
            isResting: false,
            restTimeRemaining: 0
          };
        }
        return {
          ...prev,
          restTimeRemaining: prev.restTimeRemaining - 1
        };
      });
    }, 1000);
  };

  const skipRest = () => {
    setWorkoutStats({
      ...workoutStats,
      isResting: false,
      restTimeRemaining: 0
    });
  };

  const completeExercise = async () => {
    try {
      // Delete current exercise from Firebase
      await deleteDoc(doc(db, 'currentExercise', user.uid));
      
      Alert.alert(
        'Exercise Complete! 🎉',
        `Great job completing ${exercise.name}! You finished ${workoutStats.completedSets + 1} sets.`,
        [
          {
            text: 'View Exercises',
            onPress: () => navigation.navigate('ExerciseList')
          },
          {
            text: 'Back to Dashboard',
            onPress: () => navigation.navigate('Dashboard')
          }
        ]
      );
    } catch (error) {
      console.error('Error completing exercise:', error);
    }
  };

  const cancelWorkout = () => {
    Alert.alert(
      'Cancel Workout',
      'Are you sure you want to cancel this workout? Your progress will be lost.',
      [
        { text: 'Continue Workout', style: 'cancel' },
        {
          text: 'Cancel Workout',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'currentExercise', user.uid));
              navigation.goBack();
            } catch (error) {
              console.error('Error canceling workout:', error);
              navigation.goBack();
            }
          }
        }
      ]
    );
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / totalSteps) * 100;

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' }}>
        <Text style={{ fontSize: 18, color: '#6b7280', marginBottom: 16 }}>
          Loading workout...
        </Text>
        <Text style={{ fontSize: 16, color: '#9ca3af' }}>
          {exercise.name}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      {/* Workout Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 24, paddingTop: 40 }}
      >
        <Text style={{ 
          fontSize: 28, 
          fontWeight: '800', 
          color: '#ffffff',
          textAlign: 'center',
          marginBottom: 8,
          textShadowColor: 'rgba(0, 0, 0, 0.3)',
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 4,
        }}>
          {exercise.name}
        </Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: '600' }}>
            Set {workoutStats.currentSet} of {exercise.sets || 3}
          </Text>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: '600' }}>
            ⏱️ {formatTime(Math.floor(timer / 1000))}
          </Text>
        </View>
        
        {/* Progress Bar */}
        <View style={{
          height: 8,
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          borderRadius: 4,
          marginTop: 16,
          overflow: 'hidden'
        }}>
          <View style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: '#ffffff',
            borderRadius: 4,
          }} />
        </View>
        
        <Text style={{ 
          color: '#ffffff', 
          textAlign: 'center', 
          marginTop: 8,
          fontSize: 14,
          fontWeight: '600'
        }}>
          Step {currentStep + 1} of {totalSteps}
        </Text>
      </LinearGradient>

      <View style={{ padding: 20 }}>
        {!workoutStats.exerciseStarted ? (
          /* Start Workout Screen */
          <Card style={{ marginBottom: 20 }}>
            <Text style={{ 
              fontSize: 24, 
              fontWeight: 'bold', 
              textAlign: 'center',
              color: '#1f2937',
              marginBottom: 16
            }}>
              Ready to Start?
            </Text>
            
            {exercise.imageUrl && (
              <Image
                source={{ uri: exercise.imageUrl }}
                style={{ 
                  width: '100%', 
                  height: 200, 
                  borderRadius: 12,
                  marginBottom: 16
                }}
                resizeMode="cover"
              />
            )}
            
            <Text style={{ 
              fontSize: 16, 
              color: '#6b7280',
              textAlign: 'center',
              marginBottom: 20,
              lineHeight: 24
            }}>
              {exercise.description}
            </Text>
            
            <GlassyButton
              title="🚀 Start Exercise"
              onPress={startExercise}
              variant="primary"
              size="large"
              fullWidth
            />
          </Card>
        ) : workoutStats.isResting ? (
          /* Rest Period Screen */
          <Card style={{ marginBottom: 20 }}>
            <Text style={{ 
              fontSize: 24, 
              fontWeight: 'bold', 
              textAlign: 'center',
              color: '#1f2937',
              marginBottom: 16
            }}>
              Rest Time 😴
            </Text>
            
            <Text style={{ 
              fontSize: 48, 
              fontWeight: 'bold', 
              textAlign: 'center',
              color: '#f59e0b',
              marginBottom: 16
            }}>
              {formatTime(workoutStats.restTimeRemaining)}
            </Text>
            
            <Text style={{ 
              fontSize: 16, 
              color: '#6b7280',
              textAlign: 'center',
              marginBottom: 20
            }}>
              Take a breather! Next set starts when timer ends.
            </Text>
            
            <GlassyButton
              title="Skip Rest"
              onPress={skipRest}
              variant="secondary"
              size="medium"
              fullWidth
            />
          </Card>
        ) : (
          /* Step-by-Step Cards */
          <Card style={{ marginBottom: 20 }}>
            <Text style={{ 
              fontSize: 20, 
              fontWeight: 'bold', 
              color: '#1f2937',
              marginBottom: 16,
              textAlign: 'center'
            }}>
              Current Step
            </Text>
            
            <View style={{
              backgroundColor: '#f3f4f6',
              padding: 20,
              borderRadius: 16,
              marginBottom: 20,
              borderLeftWidth: 4,
              borderLeftColor: '#667eea'
            }}>
              <Text style={{ 
                fontSize: 18, 
                color: '#374151',
                lineHeight: 28,
                textAlign: 'center'
              }}>
                {currentStepData}
              </Text>
            </View>
            
            {/* Exercise Info */}
            {exercise.reps && (
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'center',
                marginBottom: 16,
                gap: 20
              }}>
                <Text style={{ fontSize: 16, color: '#6b7280' }}>
                  🎯 Target: {exercise.reps} reps
                </Text>
                {exercise.restTime && (
                  <Text style={{ fontSize: 16, color: '#6b7280' }}>
                    ⏰ Rest: {exercise.restTime}
                  </Text>
                )}
              </View>
            )}
            
            {/* Navigation Buttons */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <GlassyButton
                title="← Previous"
                onPress={previousStep}
                variant="outline"
                size="medium"
                disabled={currentStep === 0}
                style={{ flex: 1 }}
              />
              
              <GlassyButton
                title={currentStep === totalSteps - 1 ? "Complete Set ✓" : "Next →"}
                onPress={nextStep}
                variant="primary"
                size="medium"
                style={{ flex: 2 }}
              />
            </View>
          </Card>
        )}

        {/* Workout Stats */}
        <Card style={{ marginBottom: 20 }}>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: 12,
            textAlign: 'center'
          }}>
            Workout Stats
          </Text>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#667eea' }}>
                {workoutStats.completedSets}
              </Text>
              <Text style={{ fontSize: 14, color: '#6b7280' }}>
                Sets Completed
              </Text>
            </View>
            
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#10b981' }}>
                {currentStep + 1}
              </Text>
              <Text style={{ fontSize: 14, color: '#6b7280' }}>
                Current Step
              </Text>
            </View>
            
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#f59e0b' }}>
                {Math.round(progress)}%
              </Text>
              <Text style={{ fontSize: 14, color: '#6b7280' }}>
                Progress
              </Text>
            </View>
          </View>
        </Card>

        {/* Cancel Workout */}
        <GlassyButton
          title="❌ Cancel Workout"
          onPress={cancelWorkout}
          variant="danger"
          size="medium"
          fullWidth
        />
      </View>
    </ScrollView>
  );
};

export default WorkoutTrackingScreen;
