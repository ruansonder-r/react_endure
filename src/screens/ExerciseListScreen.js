import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import { getExercisesByCategory } from '../data/sampleExercises';

const ExerciseListScreen = ({ route, navigation }) => {
  const { recommendationName } = route.params;
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    try {
      setLoading(true);
      
      // Try to query exercises from Firestore first
      const exercisesQuery = query(
        collection(db, 'exercises'),
        where('recommendationCategory', '==', recommendationName)
      );
      
      const exercisesSnapshot = await getDocs(exercisesQuery);
      const firestoreExercises = exercisesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // If no exercises found in Firestore, use sample data
      if (firestoreExercises.length === 0) {
        const sampleExercises = getExercisesByCategory(recommendationName);
        setExercises(sampleExercises);
      } else {
        setExercises(firestoreExercises);
      }
    } catch (error) {
      console.error('Error loading exercises:', error);
      // Fallback to sample data if there's an error
      const sampleExercises = getExercisesByCategory(recommendationName);
      setExercises(sampleExercises);
      
      if (sampleExercises.length === 0) {
        Alert.alert('Error', 'Failed to load exercises');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExercisePress = (exercise) => {
    navigation.navigate('ExerciseDetail', { exercise });
  };

  if (loading) {
    return <LoadingSpinner message="Loading exercises..." />;
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Card title={recommendationName} subtitle="Recommended exercises for your fitness level">
          <Text className="text-gray-600 mb-4">
            Tap on any exercise to learn how to perform it correctly and safely.
          </Text>
        </Card>

        {exercises.length === 0 ? (
          <Card>
            <Text className="text-center text-gray-600 mb-4">
              No exercises found for this recommendation.
            </Text>
            <Text className="text-center text-sm text-gray-500 mb-4">
              Our team is working on adding more exercises. Check back soon!
            </Text>
            <Button
              title="Back to Dashboard"
              onPress={() => navigation.goBack()}
              variant="outline"
            />
          </Card>
        ) : (
          <View className="space-y-4">
            {exercises.map((exercise) => (
              <Card key={exercise.id} variant="elevated">
                <View className="flex-row items-start">
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-gray-900 mb-2">
                      {exercise.name || 'Exercise'}
                    </Text>
                    
                    {exercise.targetMuscles && (
                      <Text className="text-sm text-blue-600 mb-2">
                        🎯 {Array.isArray(exercise.targetMuscles) 
                          ? exercise.targetMuscles.join(', ') 
                          : exercise.targetMuscles}
                      </Text>
                    )}
                    
                    {exercise.difficulty && (
                      <Text className="text-sm text-gray-600 mb-2">
                        📊 Difficulty: {exercise.difficulty}
                      </Text>
                    )}
                    
                    {exercise.duration && (
                      <Text className="text-sm text-gray-600 mb-2">
                        ⏱️ Duration: {exercise.duration}
                      </Text>
                    )}
                    
                    {exercise.description && (
                      <Text className="text-gray-700 mb-4" numberOfLines={2}>
                        {exercise.description}
                      </Text>
                    )}
                    
                    <Button
                      title="View Instructions"
                      onPress={() => handleExercisePress(exercise)}
                      size="small"
                    />
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ExerciseListScreen;
