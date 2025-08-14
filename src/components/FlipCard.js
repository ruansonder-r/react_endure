import React, { useState } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  interpolate,
  runOnJS 
} from 'react-native-reanimated';
import { Pressable } from 'react-native';

const { width } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const FlipCard = ({ 
  frontContent, 
  backContent, 
  style = {},
  cardStyle = {},
  onFlip = () => {},
  initialFlipped = false 
}) => {
  const [isFlipped, setIsFlipped] = useState(initialFlipped);
  const rotateY = useSharedValue(initialFlipped ? 180 : 0);
  const scale = useSharedValue(1);

  const flipCard = () => {
    const newFlipped = !isFlipped;
    
    // Animate the flip
    rotateY.value = withSpring(newFlipped ? 180 : 0, {
      damping: 15,
      stiffness: 100,
      mass: 1,
    });
    
    // Add a subtle scale animation for more dynamic feel
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 }, () => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    });
    
    // Update state and call callback
    runOnJS(setIsFlipped)(newFlipped);
    runOnJS(onFlip)(newFlipped);
  };

  const defaultCardStyle = {
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  };

  // Animated styles for the container
  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  // Animated styles for the front side
  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateYValue = interpolate(rotateY.value, [0, 180], [0, 180]);
    const opacity = interpolate(rotateY.value, [0, 90, 180], [1, 0, 0]);
    
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateYValue}deg` }
      ],
      opacity,
      backfaceVisibility: 'hidden',
    };
  });

  // Animated styles for the back side
  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateYValue = interpolate(rotateY.value, [0, 180], [180, 360]);
    const opacity = interpolate(rotateY.value, [0, 90, 180], [0, 0, 1]);
    
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateYValue}deg` }
      ],
      opacity,
      backfaceVisibility: 'hidden',
    };
  });

  return (
    <AnimatedPressable onPress={flipCard} style={[style, animatedContainerStyle]}>
      <View style={{ position: 'relative' }}>
        {/* Front side */}
        <Animated.View style={[defaultCardStyle, cardStyle, frontAnimatedStyle, { position: 'absolute', width: '100%' }]}>
          {frontContent}
        </Animated.View>
        
        {/* Back side */}
        <Animated.View style={[defaultCardStyle, cardStyle, backAnimatedStyle]}>
          {backContent}
        </Animated.View>
      </View>
    </AnimatedPressable>
  );
};

export default FlipCard;
