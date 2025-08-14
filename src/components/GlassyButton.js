// import React from 'react';
// import { Text, ActivityIndicator, View } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import Animated, { 
//   useSharedValue, 
//   useAnimatedStyle, 
//   withSpring, 
//   withSequence,
//   runOnJS
// } from 'react-native-reanimated';
// import { Pressable } from 'react-native';

// const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
// const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

// const GlassyButton = ({ 
//   title, 
//   onPress, 
//   variant = 'primary', 
//   size = 'medium', 
//   disabled = false, 
//   loading = false,
//   style = {},
//   textStyle = {},
//   className = '',
//   fullWidth = false,
//   ...props 
// }) => {
//   const scale = useSharedValue(1);
//   const opacity = useSharedValue(1);
//   const glowOpacity = useSharedValue(0);


//   const getButtonStyle = () => {
//     const baseStyle = {
//       borderRadius: size === 'small' ? 8 : size === 'large' ? 16 : 12,
//       alignItems: 'center',
//       justifyContent: 'center',
//       borderWidth: 1.5,
//       shadowOffset: { width: 0, height: 6 },
//       shadowRadius: 15,
//       elevation: 10,
//     };

//     // Size styles
//     if (size === 'small') {
//       baseStyle.paddingHorizontal = 16;
//       baseStyle.paddingVertical = 8;
//       baseStyle.minHeight = 36;
//     } else if (size === 'large') {
//       baseStyle.paddingHorizontal = 32;
//       baseStyle.paddingVertical = 16;
//       baseStyle.minHeight = 56;
//     } else {
//       baseStyle.paddingHorizontal = 24;
//       baseStyle.paddingVertical = 12;
//       baseStyle.minHeight = 44;
//     }

//     // Enhanced variant styles with gradient support
//     if (variant === 'primary') {
//       baseStyle.borderColor = 'rgba(255, 255, 255, 0.3)';
//       baseStyle.shadowColor = '#34495E';
//       baseStyle.shadowOpacity = 0.4;
//     } else if (variant === 'secondary') {
//       baseStyle.borderColor = 'rgba(255, 255, 255, 0.4)';
//       baseStyle.shadowColor = '#F1C40F';
//       baseStyle.shadowOpacity = 0.4;
//     } else if (variant === 'outline') {
//       baseStyle.borderColor = 'rgba(255, 255, 255, 0.6)';
//       baseStyle.borderWidth = 2;
//       baseStyle.shadowColor = '#ffffff';
//       baseStyle.shadowOpacity = 0.3;
//     } else if (variant === 'danger') {
//       baseStyle.borderColor = 'rgba(255, 255, 255, 0.3)';
//       baseStyle.shadowColor = '#dc2626';
//       baseStyle.shadowOpacity = 0.4;
//     }

//     if (disabled) {
//       baseStyle.opacity = 0.4;
//     }

//     if (fullWidth) {
//       baseStyle.width = '100%';
//     }

//     return baseStyle;
//   };

//   const getGradientColors = () => {
//     if (variant === 'primary') {
//       return ['rgba(52, 73, 94, 0.9)', 'rgba(44, 62, 80, 0.8)', 'rgba(52, 73, 94, 0.9)'];
//     } else if (variant === 'secondary') {
//       return ['rgba(241, 196, 15, 0.9)', 'rgba(243, 156, 18, 0.8)', 'rgba(241, 196, 15, 0.9)'];
//     } else if (variant === 'outline') {
//       return ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.3)'];
//     } else if (variant === 'danger') {
//       return ['rgba(220, 38, 38, 0.9)', 'rgba(185, 28, 28, 0.8)', 'rgba(220, 38, 38, 0.9)'];
//     }
//     return ['rgba(52, 73, 94, 0.9)', 'rgba(44, 62, 80, 0.8)', 'rgba(52, 73, 94, 0.9)'];
//   };

//   const animatedButtonStyle = useAnimatedStyle(() => {
//     return {
//       transform: [{ scale: scale.value }],
//       opacity: opacity.value,
//     };
//   });

//   const animatedGlowStyle = useAnimatedStyle(() => {
//     return {
//       opacity: glowOpacity.value,
//     };
//   });

//   const handlePressIn = () => {
//     scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
//     opacity.value = withSpring(0.8, { damping: 15, stiffness: 300 });
//     glowOpacity.value = withSpring(0.6, { damping: 15, stiffness: 300 });
//   };

//   const handlePressOut = () => {
//     scale.value = withSequence(
//       withSpring(1.02, { damping: 15, stiffness: 300 }),
//       withSpring(1, { damping: 15, stiffness: 300 })
//     );
//     opacity.value = withSpring(1, { damping: 15, stiffness: 300 });
//     glowOpacity.value = withSpring(0, { damping: 15, stiffness: 300 });
//   };

//   const handlePress = () => {
//     if (onPress && !disabled && !loading) {
//       // Add haptic feedback feel with animation
//       scale.value = withSequence(
//         withSpring(0.9, { damping: 15, stiffness: 400 }),
//         withSpring(1, { damping: 15, stiffness: 300 })
//       );
//       runOnJS(onPress)();
//     }
//   };

//   const getTextStyle = () => {
//     const baseStyle = {
//       fontWeight: '600',
//     };

//     // Size text styles
//     if (size === 'small') {
//       baseStyle.fontSize = 14;
//     } else if (size === 'large') {
//       baseStyle.fontSize = 18;
//     } else {
//       baseStyle.fontSize = 16;
//     }

//     // Text color based on variant
//     if (variant === 'outline') {
//       baseStyle.color = '#34495E';
//     } else if (variant === 'secondary') {
//       baseStyle.color = '#3a3028';
//     } else {
//       baseStyle.color = '#FDF6E3';
//     }

//     return baseStyle;
//   };

//   return (
//     <View style={{ position: 'relative' }}>
//       {/* Glow effect layer */}
//       <Animated.View
//         style={[
//           animatedGlowStyle,
//           {
//             position: 'absolute',
//             top: -4,
//             left: -4,
//             right: -4,
//             bottom: -4,
//             borderRadius: (size === 'small' ? 8 : size === 'large' ? 16 : 12) + 4,
//             backgroundColor: variant === 'primary' ? 'rgba(52, 73, 94, 0.3)' :
//                              variant === 'secondary' ? 'rgba(241, 196, 15, 0.3)' :
//                              variant === 'danger' ? 'rgba(220, 38, 38, 0.3)' :
//                              'rgba(255, 255, 255, 0.3)',
//             shadowColor: variant === 'primary' ? '#34495E' :
//                         variant === 'secondary' ? '#F1C40F' :
//                         variant === 'danger' ? '#dc2626' : '#ffffff',
//             shadowOffset: { width: 0, height: 0 },
//             shadowOpacity: 0.6,
//             shadowRadius: 20,
//             elevation: 10,
//           }
//         ]}
//       />
      
//       {/* Main button with gradient */}
//       <AnimatedPressable
//         onPress={handlePress}
//         onPressIn={handlePressIn}
//         onPressOut={handlePressOut}
//         disabled={disabled || loading}
//         style={[style, animatedButtonStyle]}
//         {...props}
//       >
//         <AnimatedLinearGradient
//           colors={getGradientColors()}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           locations={[0, 0.5, 1]}
//           style={[getButtonStyle()]}
//         >
//           {/* Glass reflection overlay */}
//           <View
//             style={{
//               position: 'absolute',
//               top: 0,
//               left: 0,
//               right: 0,
//               height: '40%',
//               backgroundColor: 'rgba(255, 255, 255, 0.2)',
//               borderTopLeftRadius: size === 'small' ? 8 : size === 'large' ? 16 : 12,
//               borderTopRightRadius: size === 'small' ? 8 : size === 'large' ? 16 : 12,
//             }}
//           />
          
//           {/* Content */}
//           {loading ? (
//             <ActivityIndicator 
//               size={size === 'small' ? 'small' : 'large'}
//               color={variant === 'outline' ? '#34495E' : '#FDF6E3'} 
//             />
//           ) : (
//             <Text style={[getTextStyle(), textStyle]}>
//               {title}
//             </Text>
//           )}
//         </AnimatedLinearGradient>
//       </AnimatedPressable>
//     </View>
//   );
// };

// export default GlassyButton;
import React from 'react';
import { Text, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withSequence,
  runOnJS
} from 'react-native-reanimated';
import { Pressable } from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const GlassyButton = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false,
  style = {},
  textStyle = {},
  className = '',
  fullWidth = false,
  ...props 
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const getButtonBaseStyle = () => {
    const baseStyle = {
      borderRadius: size === 'small' ? 8 : size === 'large' ? 16 : 12,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden', // Crucial to contain the gradient and border-radius
      borderWidth: 1.5,
      // Combining glow and shadow into a single style
      shadowOffset: { width: 0, height: 6 },
      shadowRadius: 15,
      elevation: 10,
    };

    // Size styles
    if (size === 'small') {
      baseStyle.paddingHorizontal = 16;
      baseStyle.paddingVertical = 8;
      baseStyle.minHeight = 36;
    } else if (size === 'large') {
      baseStyle.paddingHorizontal = 32;
      baseStyle.paddingVertical = 16;
      baseStyle.minHeight = 56;
    } else {
      baseStyle.paddingHorizontal = 24;
      baseStyle.paddingVertical = 12;
      baseStyle.minHeight = 44;
    }

    // Enhanced variant styles
    if (variant === 'primary') {
      baseStyle.borderColor = 'rgba(255, 255, 255, 0.3)';
      baseStyle.shadowColor = '#34495E';
      baseStyle.shadowOpacity = 0.4;
    } else if (variant === 'secondary') {
      baseStyle.borderColor = 'rgba(255, 255, 255, 0.4)';
      baseStyle.shadowColor = '#F1C40F';
      baseStyle.shadowOpacity = 0.4;
    } else if (variant === 'outline') {
      baseStyle.borderColor = 'rgba(255, 255, 255, 0.6)';
      baseStyle.borderWidth = 2;
      baseStyle.shadowColor = '#ffffff';
      baseStyle.shadowOpacity = 0.3;
    } else if (variant === 'danger') {
      baseStyle.borderColor = 'rgba(255, 255, 255, 0.3)';
      baseStyle.shadowColor = '#dc2626';
      baseStyle.shadowOpacity = 0.4;
    }

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    return baseStyle;
  };

  const getGradientColors = () => {
    // ... (Your original getGradientColors logic, no change needed)
    if (variant === 'primary') {
      return ['rgba(52, 73, 94, 0.9)', 'rgba(44, 62, 80, 0.8)', 'rgba(52, 73, 94, 0.9)'];
    } else if (variant === 'secondary') {
      return ['rgba(241, 196, 15, 0.9)', 'rgba(243, 156, 18, 0.8)', 'rgba(241, 196, 15, 0.9)'];
    } else if (variant === 'outline') {
      return ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.3)'];
    } else if (variant === 'danger') {
      return ['rgba(220, 38, 38, 0.9)', 'rgba(185, 28, 28, 0.8)', 'rgba(220, 38, 38, 0.9)'];
    }
    return ['rgba(52, 73, 94, 0.9)', 'rgba(44, 62, 80, 0.8)', 'rgba(52, 73, 94, 0.9)'];
  };

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: disabled ? 0.4 : opacity.value, // Handle disabled state here
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
    opacity.value = withSpring(0.8, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    opacity.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    if (onPress && !disabled && !loading) {
      runOnJS(onPress)();
    }
  };

  const getTextStyle = () => {
    const baseStyle = {
      fontWeight: '600',
    };

    if (size === 'small') {
      baseStyle.fontSize = 14;
    } else if (size === 'large') {
      baseStyle.fontSize = 18;
    } else {
      baseStyle.fontSize = 16;
    }

    if (variant === 'outline') {
      baseStyle.color = '#34495E';
    } else if (variant === 'secondary') {
      baseStyle.color = '#3a3028';
    } else {
      baseStyle.color = '#FDF6E3';
    }

    return baseStyle;
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        getButtonBaseStyle(), // Apply static styles here
        animatedButtonStyle,   // Apply animated styles here
        style
      ]}
      {...props}
    >
      <LinearGradient
        colors={getGradientColors()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: getButtonBaseStyle().borderRadius,
        }}
      />
      
      {/* Glass reflection overlay */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40%',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          borderTopLeftRadius: getButtonBaseStyle().borderRadius,
          borderTopRightRadius: getButtonBaseStyle().borderRadius,
        }}
      />
      
      {/* Content */}
      <View style={{zIndex: 1}}>
        {loading ? (
          <ActivityIndicator 
            size={size === 'small' ? 'small' : 'large'}
            color={variant === 'outline' ? '#34495E' : '#FDF6E3'} 
          />
        ) : (
          <Text style={[getTextStyle(), textStyle]}>
            {title}
          </Text>
        )}
      </View>
    </AnimatedPressable>
  );
};

export default GlassyButton;
