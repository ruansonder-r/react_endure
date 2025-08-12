import React from 'react';
import { View, Text, ScrollView, Image, Platform } from 'react-native';
import Card from '../components/Card';
import Button from '../components/Button';

// Conditionally import VideoView for native platforms only
let VideoView = null;
if (Platform.OS !== 'web') {
  try {
    const ExpoVideo = require('expo-video');
    VideoView = ExpoVideo.VideoView;
  } catch (error) {
    console.log('expo-video not available on this platform');
  }
}

const ExerciseDetailScreen = ({ route, navigation }) => {
  const { exercise } = route.params;

  const renderSection = (title, content, icon = '') => {
    if (!content) return null;
    
    return (
      <Card title={`${icon} ${title}`} variant="elevated" style={{ marginBottom: 16 }}>
        {Array.isArray(content) ? (
          <View>
            {content.map((item, index) => (
              <Text key={index} className="text-gray-700 mb-2">
                {typeof item === 'string' ? `• ${item}` : item}
              </Text>
            ))}
          </View>
        ) : (
          <Text className="text-gray-700 leading-6">{content}</Text>
        )}
      </Card>
    );
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        {/* Exercise Header */}
        <Card variant="primary">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            {exercise.name || 'Exercise'}
          </Text>
          
          {exercise.targetMuscles && (
            <Text className="text-blue-700 text-base font-medium mb-2">
              🎯 Target: {Array.isArray(exercise.targetMuscles) 
                ? exercise.targetMuscles.join(', ') 
                : exercise.targetMuscles}
            </Text>
          )}
          
          <View className="flex-row flex-wrap gap-2 mt-2">
            {exercise.difficulty && (
              <Text className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                📊 {exercise.difficulty}
              </Text>
            )}
            
            {exercise.duration && (
              <Text className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                ⏱️ {exercise.duration}
              </Text>
            )}
            
            {exercise.equipment && (
              <Text className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                🏋️ {exercise.equipment}
              </Text>
            )}
          </View>
        </Card>

        {/* Media Content */}
        {exercise.imageUrl && (
          <Card>
            <Image
              source={{ uri: exercise.imageUrl }}
              className="w-full h-64 rounded-lg"
              style={{ width: '100%', height: 256, borderRadius: 8 }}
              resizeMode="cover"
            />
          </Card>
        )}
        
        {exercise.videoUrl && (
          <Card>
            {Platform.OS === 'web' ? (
              <video
                src={exercise.videoUrl}
                controls
                style={{ width: '100%', height: 256, borderRadius: 8 }}
              >
                Your browser does not support the video tag.
              </video>
            ) : VideoView ? (
              <VideoView
                source={{ uri: exercise.videoUrl }}
                className="w-full h-64 rounded-lg"
                style={{ width: '100%', height: 256, borderRadius: 8 }}
                useNativeControls
                contentFit="contain"
              />
            ) : (
              <Text className="text-center text-gray-600 py-8">
                Video playback not available on this platform
              </Text>
            )}
          </Card>
        )}

        {/* Exercise Description */}
        {renderSection('Description', exercise.description, '📋')}

        {/* Instructions */}
        {renderSection('How to Perform', exercise.instructions, '📝')}

        {/* Steps */}
        {renderSection('Step-by-Step', exercise.steps, '👣')}

        {/* Tips */}
        {renderSection('Tips & Form Cues', exercise.tips, '💡')}

        {/* Common Mistakes */}
        {renderSection('Avoid These Mistakes', exercise.commonMistakes, '⚠️')}

        {/* Modifications */}
        {renderSection('Modifications', exercise.modifications, '🔄')}

        {/* Sets and Reps */}
        {(exercise.sets || exercise.reps || exercise.restTime) && (
          <Card title="📊 Recommended Sets & Reps" variant="elevated" style={{ marginBottom: 16 }}>
            {exercise.sets && (
              <Text className="text-gray-700 mb-1">Sets: {exercise.sets}</Text>
            )}
            {exercise.reps && (
              <Text className="text-gray-700 mb-1">Reps: {exercise.reps}</Text>
            )}
            {exercise.restTime && (
              <Text className="text-gray-700 mb-1">Rest: {exercise.restTime}</Text>
            )}
          </Card>
        )}

        {/* Safety Notes */}
        {renderSection('Safety Notes', exercise.safetyNotes, '🛡️')}

        {/* Progression */}
        {renderSection('Progression Ideas', exercise.progression, '📈')}

        {/* Action Buttons */}
        <View className="flex-row gap-4 mt-6">
          <View className="flex-1">
            <Button
              title="Add to Workout"
              onPress={() => {
                // TODO: Implement add to workout functionality
                navigation.navigate('ExerciseTracker');
              }}
              variant="primary"
            />
          </View>
          <View className="flex-1">
            <Button
              title="Back to List"
              onPress={() => navigation.goBack()}
              variant="outline"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default ExerciseDetailScreen;
