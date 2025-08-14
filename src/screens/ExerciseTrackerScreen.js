import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Alert, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { collection, addDoc, query, where, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import GlassyButton from '../components/GlassyButton';
import Input from '../components/Input';
import FlipCard from '../components/FlipCard';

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
        collection(db, 'userExercises'),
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
      console.error('Error loading user exercises:', error);
    }
  };

  const handleLogExercise = async () => {
    if (!exerciseName.trim() || !duration.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'userExercises'), {
        userId: user.uid,
        exerciseName: exerciseName.trim(),
        duration: duration.trim(),
        createdAt: new Date(),
        type: 'logged', // Distinguish from library exercises
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format for easy filtering
        timestamp: new Date().getTime(), // For sorting and analytics
        status: 'completed' // For future workout status tracking
      });
      
      setExerciseName('');
      setDuration('');
      loadExercises();
      Alert.alert('Success', 'Exercise logged successfully! 🎉');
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
              await deleteDoc(doc(db, 'userExercises', exerciseId));
              loadExercises();
              Alert.alert('Success', 'Exercise deleted successfully');
            } catch (error) {
              console.error('Error deleting exercise:', error);
              Alert.alert('Error', 'Failed to delete exercise');
            }
          }
        }
      ]
    );
  };

  const renderExercise = ({ item, index }) => {
    const exerciseGradients = [
      ['#667eea', '#764ba2'], // Purple to blue
      ['#4facfe', '#00f2fe'], // Blue to cyan  
      ['#43e97b', '#38f9d7'], // Green to mint
      ['#ffecd2', '#fcb69f'], // Peach to orange
      ['#a8edea', '#fed6e3'], // Mint to pink
    ];
    
    const gradientIndex = index % exerciseGradients.length;
    const selectedGradient = exerciseGradients[gradientIndex];

    const frontContent = (
      <LinearGradient
        colors={selectedGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 20, minHeight: 120, justifyContent: 'center' }}
      >
        <Text style={{
          fontSize: 20,
          fontWeight: '700',
          color: '#ffffff',
          marginBottom: 8,
          textShadowColor: 'rgba(0, 0, 0, 0.3)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 2,
        }}>
          {item.exerciseName}
        </Text>
        <Text style={{
          fontSize: 16,
          color: 'rgba(255, 255, 255, 0.9)',
          marginBottom: 4,
          textShadowColor: 'rgba(0, 0, 0, 0.2)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 1,
        }}>
          {item.duration}
        </Text>
        <Text style={{
          fontSize: 12,
          color: 'rgba(255, 255, 255, 0.8)',
          textShadowColor: 'rgba(0, 0, 0, 0.2)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 1,
        }}>
          {new Date(item.createdAt?.toDate()).toLocaleString()}
        </Text>
        
        {/* Tap indicator */}
        <View style={{
          position: 'absolute',
          bottom: 12,
          right: 12,
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 12,
        }}>
          <Text style={{
            fontSize: 10,
            color: '#ffffff',
            fontWeight: '600'
          }}>
            Tap for options
          </Text>
        </View>
      </LinearGradient>
    );

    const backContent = (
      <LinearGradient
        colors={['#f9fafb', '#f3f4f6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 20, minHeight: 120, justifyContent: 'space-between' }}
      >
        <View>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: 8,
          }}>
            {item.exerciseName}
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6b7280',
            marginBottom: 4,
          }}>
            Duration: {item.duration}
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#9ca3af',
            marginBottom: 12,
          }}>
            Logged: {new Date(item.createdAt?.toDate()).toLocaleDateString()}
          </Text>
        </View>
        
        <GlassyButton
          title="🗑️ Delete"
          onPress={() => handleDeleteExercise(item.id)}
          variant="danger"
          size="small"
          style={{ alignSelf: 'flex-end' }}
        />
      </LinearGradient>
    );

    return (
      <FlipCard
        key={item.id}
        frontContent={frontContent}
        backContent={backContent}
        style={{ marginBottom: 16 }}
      />
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <View style={{ padding: 20 }}>
        {/* Header */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            padding: 24,
            borderRadius: 20,
            marginBottom: 24,
            shadowColor: '#667eea',
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
          }}
        >
          <Text style={{
            fontSize: 28,
            fontWeight: '800',
            color: '#ffffff',
            textAlign: 'center',
            textShadowColor: 'rgba(0, 0, 0, 0.3)',
            textShadowOffset: { width: 0, height: 2 },
            textShadowRadius: 4,
            marginBottom: 8,
          }}>
            🏋️‍♀️ Exercise Tracker
          </Text>
          <Text style={{
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.9)',
            textAlign: 'center',
            textShadowColor: 'rgba(0, 0, 0, 0.2)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}>
            Track your workouts and build healthy habits
          </Text>
        </LinearGradient>
        
        {/* Log Exercise Form */}
        <LinearGradient
          colors={['#ffffff', '#f8fafc']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            padding: 20,
            borderRadius: 16,
            marginBottom: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
            borderWidth: 1,
            borderColor: 'rgba(255, 255, 255, 0.3)',
          }}
        >
          <Text style={{
            fontSize: 20,
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: 16,
            textAlign: 'center',
          }}>
            📝 Log New Exercise
          </Text>
          
          <Input
            label="Exercise Name"
            value={exerciseName}
            onChangeText={setExerciseName}
            placeholder="e.g., Push-ups, Running, Weightlifting"
            style={{ marginBottom: 16 }}
          />
          
          <Input
            label="Duration / Reps"
            value={duration}
            onChangeText={setDuration}
            placeholder="e.g., 30 minutes, 3 sets of 10 reps"
            style={{ marginBottom: 20 }}
          />
          
          <GlassyButton
            title="✅ Log Exercise"
            onPress={handleLogExercise}
            loading={loading}
            variant="primary"
            size="large"
            fullWidth
          />
        </LinearGradient>
        
        {/* Recent Exercises Header */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 22,
            fontWeight: '700',
            color: '#1f2937',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            💪 Recent Exercises
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6b7280',
            textAlign: 'center',
          }}>
            Tap any card to see options
          </Text>
        </View>
        
        {/* Exercise List */}
        {exercises.length === 0 ? (
          <LinearGradient
            colors={['#f9fafb', '#f3f4f6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 32,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 120,
              borderWidth: 2,
              borderColor: 'rgba(209, 213, 219, 0.5)',
              borderStyle: 'dashed',
            }}
          >
            <Text style={{
              fontSize: 18,
              color: '#6b7280',
              textAlign: 'center',
              marginBottom: 8,
              fontWeight: '600',
            }}>
              No exercises logged yet
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#9ca3af',
              textAlign: 'center',
            }}>
              Start by logging your first workout above!
            </Text>
          </LinearGradient>
        ) : (
          <View>
            {exercises.map((exercise, index) => renderExercise({ item: exercise, index }))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ExerciseTrackerScreen;
