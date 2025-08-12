import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

const LoadingSpinner = ({ message = 'Loading...', size = 'large' }) => {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <View className="bg-white rounded-2xl shadow-lg p-8 items-center">
        <ActivityIndicator size={size} color="#2563eb" />
        <Text className="text-gray-600 mt-4 text-lg font-medium">{message}</Text>
      </View>
    </View>
  );
};

export default LoadingSpinner;
