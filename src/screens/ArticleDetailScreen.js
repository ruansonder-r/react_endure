import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { Video } from 'expo-av';
import Card from '../components/Card';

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
            <Video
              source={{ uri: article.videoUrl }}
              className="w-full h-64 rounded-lg mb-4"
              useNativeControls
              resizeMode="contain"
            />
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
