import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import GlassyButton from '../components/GlassyButton';


const DashboardScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [currentWorkout, setCurrentWorkout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkForCurrentWorkout();
  }, [user]);

  const checkForCurrentWorkout = async () => {
    if (!user?.uid) return;
    
    try {
      const workoutDoc = await getDoc(doc(db, 'currentExercise', user.uid));
      if (workoutDoc.exists()) {
        setCurrentWorkout(workoutDoc.data());
      }
    } catch (error) {
      console.error('Error checking for current workout:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRetakeQuiz = () => {
    navigation.navigate('Quiz');
  };

  const handleViewExercises = () => {
    navigation.navigate('ExerciseList', { 
      recommendationName: user.currentRecommendation 
    });
  };

  const handleContinueWorkout = async () => {
    if (currentWorkout && currentWorkout.exerciseId) {
      try {
        // Try to get the full exercise data from Firebase
        const exerciseDoc = await getDoc(doc(db, 'exercises', currentWorkout.exerciseId));
        let exerciseData = { 
          id: currentWorkout.exerciseId, 
          name: currentWorkout.exerciseName 
        };
        
        if (exerciseDoc.exists()) {
          exerciseData = {
            id: exerciseDoc.id,
            ...exerciseDoc.data()
          };
        }
        
        // Navigate back to the workout tracking screen
        navigation.navigate('WorkoutTracking', { exercise: exerciseData });
      } catch (error) {
        console.error('Error loading exercise data:', error);
        // Fallback with basic data
        navigation.navigate('WorkoutTracking', { 
          exercise: { 
            id: currentWorkout.exerciseId, 
            name: currentWorkout.exerciseName 
          } 
        });
      }
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      <View style={{ padding: 24 }}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>
              Welcome back!
            </Text>
            <Text style={styles.subtitleText}>
              Ready to crush your fitness goals today? 💪
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Continue Workout Section */}
        {!loading && currentWorkout && (
          <Card variant="secondary" style={{ marginBottom: 24 }}>
            <Text style={styles.cardTitle}>
              🏋️ Workout in Progress
            </Text>
            <Text style={styles.cardText}>
              Continue your workout: {currentWorkout.exerciseName}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#8a7968',
              marginBottom: 16
            }}>
              Step {currentWorkout.currentStep + 1} of {currentWorkout.totalSteps} • Set {currentWorkout.stats?.currentSet || 1}
            </Text>
            <GlassyButton
              title="🚀 Continue Workout"
              onPress={handleContinueWorkout}
              variant="secondary"
              size="large"
              fullWidth
            />
          </Card>
        )}

        {user.currentRecommendation ? (
          <Card title="Your Recommended Plan" variant="primary" style={{ marginBottom: 24 }}>
            <Text style={styles.recommendationText}>
              {user.currentRecommendation}
            </Text>
            <Text style={styles.recommendationSubtext}>
              Based on your quiz answers from{' '}
              {user.lastQuizTaken ? new Date(user.lastQuizTaken.toDate()).toLocaleDateString() : 'recently'}
            </Text>
            <View style={styles.buttonContainer}>
              <Button
                title="View Exercises"
                onPress={handleViewExercises}
                variant="primary"
                size="large"
              />
              <Button
                title="Retake Quiz"
                onPress={handleRetakeQuiz}
                variant="outline"
                size="small"
              />
            </View>
          </Card>
        ) : (
          <Card title="Get Started" variant="secondary" style={{ marginBottom: 24 }}>
            <Text style={styles.getStartedText}>
              Take our fitness assessment to get your personalized workout plan.
            </Text>
            <Button
              title="Take Quiz"
              onPress={handleRetakeQuiz}
              size="large"
            />
          </Card>
        )}

        <View style={styles.cardsContainer}>
          <Card variant="elevated">
            <Text style={styles.cardTitle}>
              📚 Fitness Articles
            </Text>
            <Text style={styles.cardText}>
              Learn from expert advice and tips to improve your fitness journey.
            </Text>
            <Button
              title="Browse Articles"
              onPress={() => navigation.navigate('Articles')}
              size="large"
            />
          </Card>

          <Card variant="elevated">
            <Text style={styles.cardTitle}>
              🏃‍♂️ Exercise Tracker
            </Text>
            <Text style={styles.cardText}>
              Log your workouts and track your progress over time.
            </Text>
            <Button
              title="Track Exercises"
              onPress={() => navigation.navigate('ExerciseTracker')}
              size="large"
            />
          </Card>

          {user.isAdmin && (
            <Card variant="elevated">
              <Text className="text-xl font-bold text-gray-900 mb-2">
                ⚙️ Admin Panel
              </Text>
              <Text className="text-gray-600 mb-4 leading-6">
                Manage quiz content, articles, and recommendations.
              </Text>
              <Button
                title="Admin Panel"
                onPress={() => navigation.navigate('Admin')}
                variant="secondary"
                size="large"
              />
            </Card>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerContent: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#34495E',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 18,
    color: '#8a7968',
  },
  logoutButton: {
    backgroundColor: '#fefcf0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  logoutText: {
    color: '#c19a02',
    fontWeight: '600',
  },
  cardsContainer: {
    gap: 24,
  },
  recommendationText: {
    fontSize: 18,
    color: '#3a3028',
    marginBottom: 16,
    lineHeight: 24,
  },
  recommendationSubtext: {
    fontSize: 14,
    color: '#8a7968',
    marginBottom: 16,
  },
  getStartedText: {
    color: '#574d3f',
    marginBottom: 16,
    lineHeight: 24,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3a3028',
    marginBottom: 8,
  },
  cardText: {
    color: '#8a7968',
    marginBottom: 16,
    lineHeight: 24,
  },
  buttonContainer: {
    gap: 12,
  },
});

export default DashboardScreen;
