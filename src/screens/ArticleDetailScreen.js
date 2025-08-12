import React from 'react';
import { View, Text, ScrollView, Image, Platform } from 'react-native';
import Card from '../components/Card';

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

const ArticleDetailScreen = ({ route }) => {
  const { article } = route.params;

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Card>
          <Text className="text-2xl font-bold text-gray-900 mb-4">
            {article.title}
          </Text>
          
          {article.imageUrl && (
            <Image
              source={{ uri: article.imageUrl }}
              className="w-full h-64 rounded-lg mb-4"
              resizeMode="cover"
            />
          )}
          
          {article.videoUrl && (
            Platform.OS === 'web' ? (
              <video
                src={article.videoUrl}
                controls
                style={{ width: '100%', height: 256, borderRadius: 8, marginBottom: 16 }}
              >
                Your browser does not support the video tag.
              </video>
            ) : VideoView ? (
              <VideoView
                source={{ uri: article.videoUrl }}
                className="w-full h-64 rounded-lg mb-4"
                useNativeControls
                contentFit="contain"
              />
            ) : (
              <Text className="text-center text-gray-600 py-8">
                Video playback not available on this platform
              </Text>
            )
          )}
          
          <Text className="text-sm text-gray-500 mb-4">
            {new Date(article.createdAt?.toDate()).toLocaleDateString()}
          </Text>
          
          <Text className="text-gray-900 leading-6">
            {article.content}
          </Text>
        </Card>
      </View>
    </ScrollView>
  );
};

export default ArticleDetailScreen;
