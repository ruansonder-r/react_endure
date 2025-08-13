import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

const LoadingSpinner = ({ message = 'Loading...', size = 'large' }) => {
  return (
    <View className="flex-1 justify-center items-center" style={{backgroundColor: '#FDF6E3'}}>
      <View className="rounded-2xl shadow-lg p-8 items-center" style={{backgroundColor: '#FDF6E3'}}>
        <ActivityIndicator size={size} color="#34495E" />
        <Text className="text-gray-600 mt-4 text-lg font-medium">{message}</Text>
      </View>
    </View>
  );
};

export default LoadingSpinner;
