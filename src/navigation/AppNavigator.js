import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

// Screens
import AuthScreen from '../screens/AuthScreen';
import DashboardScreen from '../screens/DashboardScreen';
import QuizScreen from '../screens/QuizScreen';
import ArticlesScreen from '../screens/ArticlesScreen';
import ArticleDetailScreen from '../screens/ArticleDetailScreen';
import ExerciseTrackerScreen from '../screens/ExerciseTrackerScreen';
import ExerciseListScreen from '../screens/ExerciseListScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import WorkoutTrackingScreen from '../screens/WorkoutTrackingScreen';
import AdminScreen from '../screens/AdminScreen';
import ComponentDemoScreen from '../screens/ComponentDemoScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner message="Loading your fitness journey..." />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#34495E',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FDF6E3',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerShadowVisible: false,
        }}
      >
        {user ? (
          // Authenticated user screens
          <>
            <Stack.Screen 
              name="Dashboard" 
              component={DashboardScreen}
              options={{ title: 'Endure Fitness' }}
            />
            <Stack.Screen 
              name="Quiz" 
              component={QuizScreen}
              options={{ title: 'Fitness Assessment' }}
            />
            <Stack.Screen 
              name="Articles" 
              component={ArticlesScreen}
              options={{ title: 'Fitness Articles' }}
            />
            <Stack.Screen 
              name="ArticleDetail" 
              component={ArticleDetailScreen}
              options={{ title: 'Article' }}
            />
            <Stack.Screen 
              name="ExerciseTracker" 
              component={ExerciseTrackerScreen}
              options={{ title: 'Exercise Tracker' }}
            />
            <Stack.Screen 
              name="ExerciseList" 
              component={ExerciseListScreen}
              options={{ title: 'Exercises' }}
            />
            <Stack.Screen 
              name="ExerciseDetail" 
              component={ExerciseDetailScreen}
              options={{ title: 'Exercise Guide' }}
            />
            <Stack.Screen 
              name="WorkoutTracking" 
              component={WorkoutTrackingScreen}
              options={{ title: 'Workout in Progress' }}
            />
            {user.isAdmin && (
              <>
                <Stack.Screen 
                  name="Admin" 
                  component={AdminScreen}
                  options={{ title: 'Admin Panel' }}
                />
                <Stack.Screen 
                  name="ComponentDemo" 
                  component={ComponentDemoScreen}
                  options={{ title: 'UI Components Demo' }}
                />
              </>
            )}
          </>
        ) : (
          // Authentication screen
          <Stack.Screen 
            name="Auth" 
            component={AuthScreen}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
