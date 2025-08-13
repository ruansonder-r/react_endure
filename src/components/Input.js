import React from 'react';
import { View, Text, TextInput } from 'react-native';

const Input = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  error,
  className = '',
  keyboardType = 'default',
  autoCapitalize = 'sentences'
}) => {
  return (
    <View className={`mb-5 ${className}`}>
      {label && (
        <Text className="text-sm font-semibold text-gray-700 mb-2">{label}</Text>
      )}
      <TextInput
        className={`border-2 rounded-xl px-4 py-4 text-gray-900 text-base ${
          error ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-primary-600'
        } ${multiline ? 'min-h-[100px]' : ''}`}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a8998a"
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        numberOfLines={numberOfLines}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={{
          backgroundColor: '#FDF6E3',
          textAlignVertical: multiline ? 'top' : 'center'
        }}
      />
      {error && (
        <Text className="text-red-500 text-sm mt-2 font-medium">{error}</Text>
      )}
    </View>
  );
};

export default Input;
