import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gradient-to-b from-primary-50 to-white justify-center px-6">
      <View className="mb-8">
        <Text className="text-4xl font-bold text-center text-primary-900 mb-2">
          Endure Fitness
        </Text>
        <Text className="text-lg text-center text-gray-600">
          Your journey to better health starts here
        </Text>
      </View>
      
      <Card variant="elevated" className="mb-6">
        <Text className="text-2xl font-bold text-center text-gray-900 mb-8">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </Text>
        
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
        />
        
        <Button
          title={isLogin ? 'Sign In' : 'Sign Up'}
          onPress={handleSubmit}
          loading={loading}
          className="mb-4"
          size="large"
        />
        
        <Button
          title={isLogin ? 'Need an account? Sign Up' : 'Already have an account? Sign In'}
          onPress={() => setIsLogin(!isLogin)}
          variant="outline"
          size="large"
        />
      </Card>
      
      <Text className="text-center text-gray-500 text-sm">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </Text>
    </View>
  );
};

export default AuthScreen;
