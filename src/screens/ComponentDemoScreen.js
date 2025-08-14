import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import GlassyButton from '../components/GlassyButton';
import FlipCard from '../components/FlipCard';
import QuizSegment from '../components/QuizSegment';
import BentoBoxLayout from '../components/BentoBoxLayout';

const ComponentDemoScreen = ({ navigation }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Sample data for demonstrations
  const sampleArticles = [
    {
      id: '1',
      title: 'The Ultimate Guide to HIIT Training',
      description: 'High-Intensity Interval Training can boost your metabolism and burn fat efficiently.',
      fullDescription: 'High-Intensity Interval Training (HIIT) is one of the most effective workout methods for burning calories and improving cardiovascular health. This comprehensive guide covers everything you need to know about HIIT, from beginner routines to advanced techniques.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      author: 'Dr. Sarah Johnson',
      readTime: '8 min read'
    },
    {
      id: '2',
      title: 'Nutrition Myths Debunked',
      description: 'Separating fact from fiction in the world of fitness nutrition.',
      fullDescription: 'The fitness industry is full of nutrition myths that can derail your progress. Learn the science behind proper nutrition and discover what really works for sustainable weight loss and muscle building.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
      author: 'Mike Chen',
      readTime: '6 min read'
    },
    {
      id: '3',
      title: 'Building Mental Resilience',
      description: 'How to develop the mindset needed for long-term fitness success.',
      fullDescription: 'Physical fitness is as much mental as it is physical. This article explores strategies for building mental resilience, overcoming setbacks, and maintaining motivation on your fitness journey.',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
      author: 'Lisa Park',
      readTime: '10 min read'
    }
  ];

  const handleArticlePress = (article) => {
    // Transform the article data to match the expected format for ArticleDetailScreen
    const transformedArticle = {
      id: article.id,
      title: article.title,
      content: article.fullDescription,
      imageUrl: article.image,
      author: article.author,
      readTime: article.readTime,
      createdAt: new Date(), // Mock date for demo
    };
    
    navigation.navigate('ArticleDetail', { article: transformedArticle });
  };

  const frontCardContent = (
    <View style={{ padding: 20, alignItems: 'center', justifyContent: 'center', height: 200 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#34495E', textAlign: 'center' }}>
        🏋️‍♀️ Workout of the Day
      </Text>
      <Text style={{ fontSize: 16, color: '#8a7968', textAlign: 'center', marginTop: 12 }}>
        Tap to see today's featured workout
      </Text>
    </View>
  );

  const backCardContent = (
    <View style={{ padding: 20, height: 200 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#34495E', marginBottom: 12 }}>
        Upper Body Blast
      </Text>
      <Text style={{ fontSize: 14, color: '#574d3f', marginBottom: 16 }}>
        • Push-ups: 3 sets of 12{'\n'}
        • Pull-ups: 3 sets of 8{'\n'}
        • Dips: 3 sets of 10{'\n'}
        • Plank: 3 sets of 30 seconds
      </Text>
      <GlassyButton
        title="Start Workout"
        onPress={() => Alert.alert('Workout', 'Starting your workout session!')}
        variant="primary"
        size="medium"
        fullWidth
      />
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF6E3' }}>
      {/* Header */}
      <View style={{ padding: 24, alignItems: 'center' }}>
        <Text style={{ 
          fontSize: 32, 
          fontWeight: 'bold', 
          color: '#34495E',
          textAlign: 'center',
          marginBottom: 8
        }}>
          UI Components Demo
        </Text>
        <Text style={{ 
          fontSize: 16, 
          color: '#8a7968',
          textAlign: 'center'
        }}>
          Showcasing the new interactive components
        </Text>
      </View>

      {/* Glassy Buttons Section */}
      <View style={{ padding: 20, marginBottom: 20 }}>
        <Text style={{ 
          fontSize: 24, 
          fontWeight: 'bold', 
          color: '#34495E',
          marginBottom: 16,
          textAlign: 'center'
        }}>
          🌟 Glassy Buttons
        </Text>
        
        <View style={{ gap: 12 }}>
          <GlassyButton
            title="Primary Button"
            variant="primary"
            size="large"
            onPress={() => Alert.alert('Button Pressed', 'Primary button with glassy effect!')}
            fullWidth
          />
          
          <GlassyButton
            title="Secondary Button"
            variant="secondary"
            size="medium"
            onPress={() => Alert.alert('Button Pressed', 'Secondary button with animation!')}
            fullWidth
          />
          
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <GlassyButton
              title="Outline"
              variant="outline"
              size="small"
              onPress={() => Alert.alert('Button Pressed', 'Outline button!')}
              style={{ flex: 1 }}
            />
            <GlassyButton
              title="Loading..."
              variant="primary"
              size="small"
              loading={true}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </View>

      {/* Flip Card Section */}
      <View style={{ padding: 20, marginBottom: 20 }}>
        <Text style={{ 
          fontSize: 24, 
          fontWeight: 'bold', 
          color: '#34495E',
          marginBottom: 16,
          textAlign: 'center'
        }}>
          🔄 Flip Card Animation
        </Text>
        
        <FlipCard
          frontContent={frontCardContent}
          backContent={backCardContent}
          onFlip={(isFlipped) => console.log('Card flipped:', isFlipped)}
        />
      </View>

      {/* Quiz Segment Section */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ 
          fontSize: 24, 
          fontWeight: 'bold', 
          color: '#34495E',
          marginBottom: 16,
          textAlign: 'center'
        }}>
          📝 Quiz Segment with Gradients
        </Text>
        
        <QuizSegment
          question="What is your primary fitness goal?"
          options={[
            'Build muscle mass',
            'Lose weight',
            'Improve endurance',
            'General health & wellness'
          ]}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={setSelectedAnswer}
          questionNumber={1}
          totalQuestions={5}
          progress={0.2}
        />
      </View>

      {/* Bento Box Layout Section */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ 
          fontSize: 24, 
          fontWeight: 'bold', 
          color: '#34495E',
          marginBottom: 16,
          textAlign: 'center',
          paddingHorizontal: 20
        }}>
          📰 Bento Box Article Layout
        </Text>
        
        <BentoBoxLayout 
          articles={sampleArticles}
          onArticlePress={handleArticlePress}
        />
      </View>

      {/* Navigation Button */}
      <View style={{ padding: 20, marginBottom: 40 }}>
        <GlassyButton
          title="← Back to Dashboard"
          variant="outline"
          size="large"
          onPress={() => navigation.goBack()}
          fullWidth
        />
      </View>
    </ScrollView>
  );
};

export default ComponentDemoScreen;
