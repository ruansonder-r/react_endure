import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import { collection, addDoc, query, where, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const ExerciseTrackerScreen = () => {
  const [exercises, setExercises] = useState([]);
  const [exerciseName, setExerciseName] = useState('');
  const [duration, setDuration] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    try {
      const q = query(
        collection(db, 'exercises'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const exercisesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setExercises(exercisesData);
    } catch (error) {
      console.error('Error loading exercises:', error);
    }
  };

  const handleLogExercise = async () => {
    if (!exerciseName.trim() || !duration.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'exercises'), {
        userId: user.uid,
        exerciseName: exerciseName.trim(),
        duration: duration.trim(),
        createdAt: new Date()
      });
      
      setExerciseName('');
      setDuration('');
      loadExercises();
    } catch (error) {
      console.error('Error logging exercise:', error);
      Alert.alert('Error', 'Failed to log exercise');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteExercise = async (exerciseId) => {
    Alert.alert(
      'Delete Exercise',
      'Are you sure you want to delete this exercise?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'exercises', exerciseId));
              loadExercises();
            } catch (error) {
              console.error('Error deleting exercise:', error);
              Alert.alert('Error', 'Failed to delete exercise');
            }
          }
        }
      ]
    );
  };

  const renderExercise = ({ item }) => (
    <Card className="mb-3">
      <View className="flex-row justify-between items-center">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-900">
            {item.exerciseName}
          </Text>
          <Text className="text-gray-600">
            {item.duration}
          </Text>
          <Text className="text-sm text-gray-500">
            {new Date(item.createdAt?.toDate()).toLocaleString()}
          </Text>
        </View>
        <Button
          title="Delete"
          onPress={() => handleDeleteExercise(item.id)}
          variant="danger"
          size="small"
        />
      </View>
    </Card>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900 mb-6">
          Exercise Tracker
        </Text>
        
        <Card title="Log New Exercise" className="mb-6">
          <Input
            label="Exercise Name"
            value={exerciseName}
            onChangeText={setExerciseName}
            placeholder="e.g., Push-ups, Running, Weightlifting"
          />
          
          <Input
            label="Duration / Reps"
            value={duration}
            onChangeText={setDuration}
            placeholder="e.g., 30 minutes, 3 sets of 10 reps"
          />
          
          <Button
            title="Log Exercise"
            onPress={handleLogExercise}
            loading={loading}
          />
        </Card>
        
        <View className="mb-4">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Recent Exercises
          </Text>
        </View>
        
        {exercises.length === 0 ? (
          <Card>
            <Text className="text-center text-gray-600">
              No exercises logged yet. Start by logging your first workout!
            </Text>
          </Card>
        ) : (
          <FlatList
            data={exercises}
            renderItem={renderExercise}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

export default ExerciseTrackerScreen;
