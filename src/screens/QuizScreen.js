import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import QuizSegment from '../components/QuizSegment';
import GlassyButton from '../components/GlassyButton';

const QuizScreen = ({ navigation }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'quizQuestions'));
      const questionsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setQuestions(questionsData.sort((a, b) => a.order - b.order));
    } catch (error) {
      console.error('Error loading questions:', error);
      Alert.alert('Error', 'Failed to load quiz questions');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateRecommendation = async () => {
    setSubmitting(true);
    try {
      // Get recommendation mappings from Firestore
      const mappingsSnapshot = await getDocs(collection(db, 'recommendationMappings'));
      const mappings = mappingsSnapshot.docs.map(doc => doc.data());
      
      // Calculate score based on answers
      let score = 0;
      Object.values(answers).forEach(answer => {
        score += parseInt(answer) || 0;
      });
      
      // Find recommendation based on score
      let recommendation = 'Beginner Fitness Plan';
      for (const mapping of mappings) {
        if (score >= mapping.minScore && score <= mapping.maxScore) {
          recommendation = mapping.recommendation;
          break;
        }
      }
      
      // Update user's recommendation
      await updateDoc(doc(db, 'users', user.uid), {
        currentRecommendation: recommendation,
        lastQuizTaken: new Date(),
        quizAnswers: answers
      });
      
      // Navigate directly to the recommended exercises
      navigation.replace('ExerciseList', { 
        recommendationName: recommendation 
      });
    } catch (error) {
      console.error('Error calculating recommendation:', error);
      Alert.alert('Error', 'Failed to process your answers');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center" style={{ backgroundColor: '#FDF6E3' }}>
        <Text className="text-lg" style={{ color: '#8a7968' }}>Loading quiz...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View className="flex-1 justify-center items-center px-6" style={{ backgroundColor: '#FDF6E3' }}>
        <Text className="text-lg text-center mb-4" style={{ color: '#8a7968' }}>No quiz questions available</Text>
        <GlassyButton title="Go to Dashboard" onPress={() => navigation.replace('Dashboard')} />
      </View>
    );
  }

  const question = questions[currentQuestion];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      <QuizSegment
        question={question.question}
        options={question.options}
        selectedAnswer={answers[question.id]}
        onAnswerSelect={handleAnswer}
        questionNumber={currentQuestion + 1}
        totalQuestions={questions.length}
        progress={(currentQuestion + 1) / questions.length}
      />
      
      <View className="flex-row justify-between items-center mt-4 mb-8 px-8">
        <GlassyButton
          title="Previous"
          onPress={prevQuestion}
          disabled={currentQuestion === 0}
          variant="outline"
          size="medium"
        />
        
        {currentQuestion === questions.length - 1 ? (
          <GlassyButton
            title="Submit Quiz"
            onPress={calculateRecommendation}
            loading={submitting}
            disabled={Object.keys(answers).length < questions.length}
            size="medium"
            variant="secondary"
          />
        ) : (
          <GlassyButton
            title="Next"
            onPress={nextQuestion}
            disabled={!answers[question.id]}
            size="medium"
          />
        )}
      </View>
    </ScrollView>
  );
};

export default QuizScreen;
