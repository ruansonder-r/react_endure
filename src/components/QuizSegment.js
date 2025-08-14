import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GlassyButton from './GlassyButton';

const { width } = Dimensions.get('window');

const QuizSegment = ({ 
  question,
  options = [],
  selectedAnswer,
  onAnswerSelect,
  questionNumber,
  totalQuestions,
  progress = 0,
  style = {}
}) => {
  // Array of vibrant gradient combinations for variety
  const gradients = [
    ['#667eea', '#764ba2'], // Purple to blue gradient
    ['#f093fb', '#f5576c'], // Pink to coral gradient
    ['#4facfe', '#00f2fe'], // Blue to cyan gradient
    ['#43e97b', '#38f9d7'], // Green to mint gradient
    ['#ffecd2', '#fcb69f'], // Peach to orange gradient
    ['#a8edea', '#fed6e3'], // Mint to pink gradient
    ['#ff9a9e', '#fecfef'], // Coral to lavender gradient
    ['#96fbc4', '#f9f047'], // Mint to yellow gradient
  ];

  // Select gradient based on question number to ensure variety
  const gradientIndex = (questionNumber - 1) % gradients.length;
  const selectedGradient = gradients[gradientIndex];

  return (
    <LinearGradient
      colors={selectedGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{
        margin: 16,
        borderRadius: 28,
        overflow: 'hidden',
        shadowColor: selectedGradient[0],
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
      }, style]}
    >
      <View style={{ padding: 24 }}>
        {/* Progress Section */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: 12 
          }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '700',
              color: '#ffffff',
              textShadowColor: 'rgba(0, 0, 0, 0.3)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 2,
            }}>
              Question {questionNumber} of {totalQuestions}
            </Text>
            <Text style={{
              fontSize: 14,
              fontWeight: '700',
              color: '#ffffff',
              textShadowColor: 'rgba(0, 0, 0, 0.3)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 2,
            }}>
              {Math.round(progress * 100)}%
            </Text>
          </View>
          
          {/* Enhanced Progress Bar */}
          <View style={{
            height: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            borderRadius: 4,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: 'rgba(255, 255, 255, 0.4)',
          }}>
            <View style={{
              height: '100%',
              width: `${progress * 100}%`,
              backgroundColor: '#ffffff',
              borderRadius: 4,
              shadowColor: '#ffffff',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 4,
              elevation: 2,
            }} />
          </View>
        </View>

        {/* Enhanced Question Text */}
        <Text style={{
          fontSize: 24,
          fontWeight: '800',
          color: '#ffffff',
          marginBottom: 32,
          lineHeight: 34,
          textAlign: 'center',
          textShadowColor: 'rgba(0, 0, 0, 0.4)',
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 4,
          letterSpacing: 0.5,
        }}>
          {question}
        </Text>

        {/* Answer Options */}
        <View style={{ gap: 16 }}>
          {options.map((option, index) => (
            <GlassyButton
              key={index}
              title={option}
              variant={selectedAnswer === index.toString() ? 'primary' : 'outline'}
              size="large"
              onPress={() => onAnswerSelect(index.toString())}
              fullWidth
              style={{
                backgroundColor: selectedAnswer === index.toString() 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(255, 255, 255, 0.2)',
                borderColor: selectedAnswer === index.toString()
                  ? 'rgba(255, 255, 255, 0.8)'
                  : 'rgba(255, 255, 255, 0.4)',
                borderWidth: 2,
                shadowColor: selectedAnswer === index.toString() ? '#ffffff' : 'transparent',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: selectedAnswer === index.toString() ? 6 : 2,
              }}
              textStyle={{
                fontSize: 16,
                lineHeight: 24,
                textAlign: 'center',
                fontWeight: selectedAnswer === index.toString() ? '700' : '600',
                color: selectedAnswer === index.toString() ? selectedGradient[0] : '#ffffff',
                textShadowColor: selectedAnswer === index.toString() ? 'transparent' : 'rgba(0, 0, 0, 0.3)',
                textShadowOffset: { width: 0, height: 1 },
                textShadowRadius: 2,
              }}
            />
          ))}
        </View>

        {/* Enhanced Decorative Elements */}
        <View style={{
          position: 'absolute',
          top: 20,
          right: 20,
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 2,
          borderColor: 'rgba(255, 255, 255, 0.4)',
          shadowColor: '#ffffff',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 3,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '800',
            color: '#ffffff',
            textShadowColor: 'rgba(0, 0, 0, 0.3)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}>
            {questionNumber}
          </Text>
        </View>
        
        {/* Additional floating decorative elements */}
        <View style={{
          position: 'absolute',
          top: 24,
          left: 24,
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          shadowColor: '#ffffff',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 4,
          elevation: 2,
        }} />
        <View style={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
        }} />
      </View>
    </LinearGradient>
  );
};

export default QuizSegment;
