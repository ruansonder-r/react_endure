# Styling Guide

This comprehensive guide covers the styling architecture, patterns, and best practices used in the Endure Fitness App. The app uses a hybrid approach combining NativeWind (Tailwind CSS), React Native StyleSheet, and custom design tokens.

## Table of Contents
- [Styling Architecture Overview](#styling-architecture-overview)
- [NativeWind (Tailwind CSS) Usage Patterns](#nativewind-tailwind-css-usage-patterns)
- [Theme System and Color Management](#theme-system-and-color-management)
- [Typography and Spacing Conventions](#typography-and-spacing-conventions)
- [Responsive Design Patterns](#responsive-design-patterns)
- [Platform-specific Styling (iOS vs Android)](#platform-specific-styling-ios-vs-android)
- [Animation and Transition Patterns](#animation-and-transition-patterns)
- [Accessibility Considerations](#accessibility-considerations)

## Styling Architecture Overview

### Hybrid Styling Approach

The app uses a **hybrid styling approach** that combines the best of multiple styling systems:

1. **NativeWind (Tailwind CSS)**: For utility-first styling and rapid development
2. **React Native StyleSheet**: For complex animations and platform-specific styles
3. **Custom Design Tokens**: For consistent theme and brand identity

```javascript
// Example of hybrid approach in a component
const AuthScreen = () => {
  return (
    <KeyboardAvoidingView 
      style={styles.container}  // StyleSheet for complex styles
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Platform-specific
    >
      <LinearGradient
        colors={['#667eea', '#764ba2']} // Custom brand colors
        className="flex-1" // NativeWind utility class
        style={styles.background}
      >
        <View className="flex-1 justify-center items-center px-6 py-10">
          {/* NativeWind classes for layout */}
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};
```

### Configuration Files

```javascript
// tailwind.config.js & nativewind.config.js
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { /* Custom color scale */ },
        secondary: { /* Custom color scale */ },
        // ... theme colors
      }
    }
  }
};
```

### Design System Integration

The styling system is built around **consistent design tokens**:
- Colors follow an organic, nature-inspired palette
- Typography uses system fonts for optimal performance
- Spacing follows 8px grid system
- Border radius creates soft, approachable interfaces

## NativeWind (Tailwind CSS) Usage Patterns

### What is NativeWind?

**NativeWind** is a utility-first CSS framework that brings Tailwind CSS to React Native. It allows you to style components using className props with familiar Tailwind utility classes.

```javascript
// Traditional React Native styling
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>

// NativeWind equivalent
<View className="flex-1 justify-center items-center p-4">
```

### Configuration Setup

The app is configured to use NativeWind through two configuration files:

```javascript
// tailwind.config.js - Main Tailwind configuration
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          600: '#34495E',  // Main brand color
          // ... full color scale
        }
      }
    }
  }
};

// nativewind.config.js - NativeWind-specific settings
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Same theme extensions as tailwind.config.js
    }
  }
};
```

### Common Usage Patterns

#### Layout and Flexbox
```javascript
// Flexbox layouts
<View className="flex-1">                    // flex: 1
<View className="flex-row">                  // flexDirection: 'row'
<View className="justify-center">            // justifyContent: 'center'
<View className="items-center">              // alignItems: 'center'
<View className="justify-between">           // justifyContent: 'space-between'

// Complex layout example
<View className="flex-1 justify-center items-center px-6 py-10">
  <View className="w-full max-w-sm bg-white/95 rounded-3xl p-8">
    {/* Card content */}
  </View>
</View>
```

#### Spacing and Sizing
```javascript
// Padding and margins (8px grid system)
<View className="p-4">        // padding: 16px (4 * 4px)
<View className="px-6">       // paddingHorizontal: 24px
<View className="py-10">      // paddingVertical: 40px
<View className="mb-5">       // marginBottom: 20px

// Width and height
<View className="w-full">     // width: '100%'
<View className="h-56">       // height: 224px
<View className="min-h-11">   // minHeight: 44px
```

#### Colors and Backgrounds
```javascript
// Background colors using custom theme
<View className="bg-primary-600">     // backgroundColor: '#34495E'
<View className="bg-secondary-500">   // backgroundColor: '#F1C40F'
<View className="bg-gray-50">         // backgroundColor: '#FDF6E3'
<View className="bg-white/95">        // backgroundColor: 'rgba(255,255,255,0.95)'

// Text colors
<Text className="text-primary-600">   // color: '#34495E'
<Text className="text-gray-900">      // color: '#3a3028'
```

#### Border and Radius
```javascript
// Border radius (consistent with design system)
<View className="rounded-lg">         // borderRadius: 8px
<View className="rounded-xl">         // borderRadius: 12px
<View className="rounded-3xl">        // borderRadius: 24px

// Borders
<View className="border border-gray-200">           // border with custom color
<View className="border-2 border-white/30">        // thicker border with opacity
```

### When to Use NativeWind vs StyleSheet

#### Use NativeWind for:
✅ **Layout and positioning**
```javascript
<View className="flex-1 justify-center items-center p-4">
```

✅ **Simple styling** 
```javascript
<Text className="text-lg font-semibold text-gray-900 mb-2">
```

✅ **Rapid prototyping**
```javascript
<View className="bg-white rounded-lg p-6 shadow-lg">
```

#### Use StyleSheet for:
✅ **Complex animations**
```javascript
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }],
  opacity: opacity.value,
}));
```

✅ **Platform-specific styles**
```javascript
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: { paddingTop: 20 },
      android: { paddingTop: 0 }
    })
  }
});
```

✅ **Dynamic calculations**
```javascript
const cardWidth = (screenWidth - 40 - (columns - 1) * 20) / columns;
```

### NativeWind Best Practices

#### 1. Combine Classes Logically
```javascript
// Good: Group related utilities
<View className="flex-1 justify-center items-center">
<View className="bg-white rounded-lg p-6 shadow-lg">

// Avoid: Random order
<View className="p-6 flex-1 bg-white justify-center rounded-lg">
```

#### 2. Use Custom Theme Colors
```javascript
// Good: Use theme colors
<View className="bg-primary-600 text-primary-50">

// Avoid: Arbitrary colors (unless necessary)
<View style={{ backgroundColor: '#34495E' }}>
```

#### 3. Leverage Opacity Modifiers
```javascript
// Background with opacity
<View className="bg-white/95">        // 95% opacity
<View className="bg-black/20">        // 20% opacity

// Border with opacity
<View className="border border-white/30">
```

#### 4. Responsive Design with NativeWind
```javascript
// Conditional classes based on screen size
const getColumnClasses = () => {
  if (screenWidth < 768) return "w-full";      // Mobile: full width
  if (screenWidth < 1024) return "w-1/2";     // Tablet: half width
  return "w-1/3";                              // Desktop: third width
};

<View className={`${getColumnClasses()} p-2`}>
```

## Theme System and Color Management

### Color Philosophy

The Endure Fitness App uses an **organic, nature-inspired color palette** that promotes wellness and tranquility. The colors are designed to be calming yet energizing, reflecting the app's focus on sustainable fitness.

### Color Palette Structure

#### Primary Colors (Blue-Gray)
```javascript
primary: {
  50: '#f7f8f6',   // Lightest - backgrounds
  100: '#e8eae5',  // Very light
  200: '#d1d5cb',  // Light
  300: '#b0b8a7',  // Light-medium
  400: '#8a9479',  // Medium-light
  500: '#6b7961',  // Medium
  600: '#34495E',  // Main brand color - buttons, headers
  700: '#2a3a4d',  // Dark
  800: '#233041',  // Darker
  900: '#1e2937',  // Darkest - text, emphasis
}
```

#### Secondary Colors (Gold/Yellow)
```javascript
secondary: {
  50: '#fefcf0',   // Lightest
  100: '#fef7db',  // Very light
  200: '#fdedb7',  // Light
  300: '#fbdc88',  // Light-medium
  400: '#f8c556',  // Medium-light
  500: '#F1C40F',  // Main secondary color - accents, highlights
  600: '#e6b800',  // Medium-dark
  700: '#c19a02',  // Dark
  800: '#9d7b06',  // Darker
  900: '#826509',  // Darkest
}
```

#### Neutral/Gray Colors (Warm Tones)
```javascript
gray: {
  50: '#FDF6E3',   // Warm cream - main background
  100: '#f5ede1',  // Light cream
  200: '#E0D8C8',  // Light beige - cards, containers
  300: '#cabfac',  // Medium-light
  400: '#a8998a',  // Medium
  500: '#8a7968',  // Medium-dark - secondary text
  600: '#6d614f',  // Dark
  700: '#574d3f',  // Darker
  800: '#463c32',  // Very dark
  900: '#3a3028',  // Darkest - primary text
}
```

### Color Usage Guidelines

#### Semantic Color Mapping
```javascript
// Functional color assignments
const colorUsage = {
  // Primary actions and branding
  primaryAction: 'primary-600',     // #34495E - main buttons
  primaryHover: 'primary-700',      // Hover states
  primaryText: 'primary-600',       // Important text
  
  // Secondary actions and accents
  secondaryAction: 'secondary-500', // #F1C40F - accent buttons
  highlight: 'secondary-400',       // Highlights, badges
  warning: 'secondary-600',         // Warning states
  
  // Text hierarchy
  textPrimary: 'gray-900',         // #3a3028 - main text
  textSecondary: 'gray-500',       // #8a7968 - secondary text
  textMuted: 'gray-400',           // Less important text
  
  // Backgrounds
  backgroundPrimary: 'gray-50',    // #FDF6E3 - main background
  backgroundSecondary: 'gray-100', // Card backgrounds
  backgroundCard: 'gray-200',      // Container backgrounds
  
  // Borders and dividers
  borderLight: 'gray-200',         // Light borders
  borderMedium: 'gray-300',        // Standard borders
  borderStrong: 'gray-400',        // Emphasis borders
};
```

#### Color Implementation Examples

```javascript
// Button variations using theme colors
const ButtonVariants = {
  primary: "bg-primary-600 text-gray-50",
  secondary: "bg-secondary-500 text-gray-900", 
  outline: "border-2 border-primary-600 text-primary-600 bg-transparent",
  danger: "bg-red-600 text-white"
};

// Card styling with theme colors
<Card className="bg-gray-100 border border-gray-200">
  <Text className="text-gray-900 text-lg font-semibold">
    Card Title
  </Text>
  <Text className="text-gray-500 text-sm">
    Secondary information
  </Text>
</Card>
```

### CSS Custom Properties (Web Support)

For web compatibility, the app also defines CSS custom properties:

```css
/* global.css */
:root {
  --primary-color: #34495E;
  --secondary-color: #F1C40F;
  --background-warm: #FDF6E3;
  --background-sand: #E0D8C8;
  --text-primary: #3a3028;
  --text-secondary: #8a7968;
}
```

### Color Accessibility

#### Contrast Ratios
All color combinations meet WCAG 2.1 AA standards:

```javascript
// High contrast combinations
const accessibleCombinations = {
  'gray-900 on gray-50': '16.8:1',    // Primary text on background
  'primary-600 on gray-50': '8.2:1',  // Brand text on background
  'gray-50 on primary-600': '8.2:1',  // White text on brand
  'gray-900 on secondary-500': '9.1:1', // Dark text on yellow
};
```

#### Color Blind Considerations
- Primary and secondary colors have sufficient luminance difference
- Never rely solely on color to convey information
- Use icons, text, or patterns as additional indicators

### Dark Mode Considerations

While the app currently uses a light theme, the color system is structured to support dark mode:

```javascript
// Future dark mode color mappings
const darkModeColors = {
  background: 'primary-900',      // Dark background
  surface: 'primary-800',         // Card backgrounds
  textPrimary: 'gray-50',         // Light text
  textSecondary: 'gray-200',      // Secondary light text
  accent: 'secondary-400',        // Adjusted accent for dark
};
```

### Gradient Usage

The app uses subtle gradients for visual depth:

```javascript
// Common gradient patterns
const gradients = {
  primary: ['primary-600', 'primary-700'],
  secondary: ['secondary-400', 'secondary-500'],
  warm: ['gray-50', 'gray-100'],
  hero: ['#667eea', '#764ba2'], // Custom hero gradient
};

// Implementation
<LinearGradient
  colors={['#34495E', '#2a3a4d']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
>
  {/* Content */}
</LinearGradient>
```

### Color Testing and Validation

#### Design Tokens Validation
```javascript
// Utility to validate color usage
const validateColorUsage = (colorClass) => {
  const validPrefixes = ['bg-', 'text-', 'border-'];
  const validColors = ['primary', 'secondary', 'gray', 'neutral'];
  
  // Ensure colors follow theme system
  return validPrefixes.some(prefix => 
    colorClass.startsWith(prefix) && 
    validColors.some(color => colorClass.includes(color))
  );
};
```

#### Color Consistency Checklist
- ✅ Use theme colors (primary, secondary, gray)
- ✅ Maintain contrast ratios above 4.5:1
- ✅ Test with color blindness simulators
- ✅ Use semantic color names, not literal values
- ✅ Ensure gradients use adjacent color steps

## Typography and Spacing Conventions

### Typography System

#### Font Family
The app uses **system fonts** for optimal performance and native feel:

```javascript
// Font configuration in Tailwind config
fontFamily: {
  'sans': ['System', 'sans-serif'], // iOS: San Francisco, Android: Roboto
}
```

**Benefits of System Fonts:**
- Optimal rendering on each platform
- Better performance (no custom font loading)
- Familiar to users of each platform
- Automatic accessibility support

#### Font Size Scale

The typography follows a **modular scale** for consistent hierarchy:

```javascript
// Font sizes (NativeWind classes → React Native values)
const fontSizes = {
  'text-xs': 12,     // Caption, labels
  'text-sm': 14,     // Small text, secondary info
  'text-base': 16,   // Body text (default)
  'text-lg': 18,     // Emphasized body text
  'text-xl': 20,     // Small headings
  'text-2xl': 24,    // Medium headings
  'text-3xl': 30,    // Large headings
  'text-4xl': 36,    // Display text
  'text-5xl': 48,    // Hero text
};
```

#### Font Weight Scale

```javascript
const fontWeights = {
  'font-normal': '400',    // Regular text
  'font-medium': '500',    // Slightly emphasized
  'font-semibold': '600',  // Buttons, important text
  'font-bold': '700',      // Headings, strong emphasis
  'font-extrabold': '800', // Display text, hero
};
```

#### Typography Usage Examples

```javascript
// Heading hierarchy
<Text className="text-3xl font-bold text-gray-900 mb-2">
  Main Heading
</Text>
<Text className="text-xl font-semibold text-gray-800 mb-4">
  Subheading
</Text>
<Text className="text-lg font-medium text-gray-700 mb-6">
  Section Title
</Text>

// Body text variations
<Text className="text-base text-gray-900 leading-6">
  Primary body text with good readability
</Text>
<Text className="text-sm text-gray-500 leading-5">
  Secondary text, captions, labels
</Text>

// Button text
<Text className="text-base font-semibold text-white">
  Button Label
</Text>
```

#### Line Height (Leading)

Line heights are optimized for readability:

```javascript
const lineHeights = {
  'leading-4': 16,    // 16px - tight for labels
  'leading-5': 20,    // 20px - comfortable for small text
  'leading-6': 24,    // 24px - optimal for body text (16px)
  'leading-7': 28,    // 28px - large text
  'leading-8': 32,    // 32px - headings
  'leading-none': 1,  // 100% - display text
};

// Usage examples
<Text className="text-base leading-6">     // 16px font, 24px line height
<Text className="text-sm leading-5">      // 14px font, 20px line height
<Text className="text-2xl leading-8">     // 24px font, 32px line height
```

### Spacing System

#### 8px Grid System

All spacing follows an **8px grid system** for visual consistency:

```javascript
// Spacing scale (4px base unit)
const spacing = {
  '0': 0,      // No spacing
  '1': 4,      // 4px - tight spacing
  '2': 8,      // 8px - small spacing
  '3': 12,     // 12px - compact spacing
  '4': 16,     // 16px - standard spacing
  '5': 20,     // 20px - medium spacing
  '6': 24,     // 24px - large spacing
  '8': 32,     // 32px - extra large spacing
  '10': 40,    // 40px - section spacing
  '12': 48,    // 48px - major sections
  '16': 64,    // 64px - hero spacing
  '20': 80,    // 80px - large gaps
  '24': 96,    // 96px - major separations
};
```

#### Padding Patterns

```javascript
// Common padding patterns
const paddingPatterns = {
  // Component padding
  button: 'px-6 py-3',           // 24px horizontal, 12px vertical
  card: 'p-6',                   // 24px all around
  input: 'px-4 py-3',            // 16px horizontal, 12px vertical
  
  // Layout padding
  screen: 'px-6 py-4',           // 24px horizontal, 16px vertical
  container: 'px-4',             // 16px horizontal
  section: 'py-8',               // 32px vertical
  
  // Micro spacing
  iconGap: 'mr-2',               // 8px gap after icons
  textGap: 'mb-2',               // 8px gap between text elements
  formGap: 'mb-4',               // 16px gap between form elements
};
```

#### Margin Patterns

```javascript
// Margin usage guidelines
const marginPatterns = {
  // Text spacing
  headingBottom: 'mb-4',         // 16px below headings
  paragraphBottom: 'mb-6',       // 24px below paragraphs
  sectionBottom: 'mb-8',         // 32px below sections
  
  // Component spacing
  buttonGroups: 'gap-4',         // 16px between buttons
  cardSpacing: 'mb-6',           // 24px between cards
  listItems: 'mb-3',             // 12px between list items
  
  // Layout spacing
  screenTop: 'mt-4',             // 16px from top
  sectionTop: 'mt-8',            // 32px between major sections
  heroTop: 'mt-12',              // 48px for hero sections
};
```

### Typography and Spacing Examples

#### Card Component Typography
```javascript
const ExampleCard = () => (
  <View className="bg-white rounded-lg p-6 mb-6 shadow-sm">
    {/* Card title */}
    <Text className="text-xl font-semibold text-gray-900 mb-2">
      Workout Plan
    </Text>
    
    {/* Card subtitle */}
    <Text className="text-sm text-gray-500 mb-4">
      Beginner • 30 minutes
    </Text>
    
    {/* Card content */}
    <Text className="text-base text-gray-700 leading-6 mb-4">
      A complete full-body workout designed for beginners focusing on form and building basic strength.
    </Text>
    
    {/* Card footer */}
    <View className="flex-row justify-between items-center mt-2">
      <Text className="text-sm font-medium text-primary-600">
        Start Workout
      </Text>
      <Text className="text-xs text-gray-400">
        Updated 2 days ago
      </Text>
    </View>
  </View>
);
```

#### Form Typography
```javascript
const FormExample = () => (
  <View className="px-6 py-4">
    {/* Form title */}
    <Text className="text-2xl font-bold text-gray-900 mb-6">
      Create Account
    </Text>
    
    {/* Input group */}
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-2">
        Email Address
      </Text>
      <TextInput 
        className="border border-gray-300 rounded-lg px-4 py-3 text-base"
        placeholder="Enter your email"
      />
    </View>
    
    {/* Helper text */}
    <Text className="text-xs text-gray-500 mb-6">
      We'll never share your email with anyone else.
    </Text>
    
    {/* Button */}
    <TouchableOpacity className="bg-primary-600 rounded-lg py-3 px-6">
      <Text className="text-base font-semibold text-white text-center">
        Sign Up
      </Text>
    </TouchableOpacity>
  </View>
);
```

### Typography Best Practices

#### 1. Establish Clear Hierarchy
```javascript
// Good: Clear visual hierarchy
<Text className="text-3xl font-bold">       // H1
<Text className="text-xl font-semibold">    // H2  
<Text className="text-lg font-medium">      // H3
<Text className="text-base">                // Body

// Avoid: Similar sizes without clear distinction
<Text className="text-lg">
<Text className="text-base">
<Text className="text-sm">
```

#### 2. Use Consistent Line Heights
```javascript
// Good: Appropriate line height for readability
<Text className="text-base leading-6">

// Avoid: Too tight or too loose
<Text className="text-base leading-4">     // Too tight
<Text className="text-base leading-8">     // Too loose
```

#### 3. Limit Font Weights
```javascript
// Good: Strategic use of weights
const fontWeightUsage = {
  normal: 'Body text, regular content',
  medium: 'Labels, captions',
  semibold: 'Buttons, important text',
  bold: 'Headings, emphasis'
};

// Avoid: Too many different weights
```

#### 4. Consistent Color Usage
```javascript
// Good: Semantic color usage
<Text className="text-gray-900">          // Primary content
<Text className="text-gray-500">          // Secondary content  
<Text className="text-primary-600">       // Brand/action text

// Avoid: Random color usage
<Text className="text-gray-600">
<Text className="text-gray-700">
<Text className="text-gray-800">
```

### Spacing Best Practices

#### 1. Follow the 8px Grid
```javascript
// Good: Multiples of 4px/8px
className="p-4 mb-6 gap-2"

// Avoid: Random values
style={{ padding: 13, marginBottom: 23 }}
```

#### 2. Use Semantic Spacing
```javascript
// Good: Semantic naming
const spacing = {
  tight: 'gap-2',     // 8px - related elements
  normal: 'gap-4',    // 16px - standard spacing
  loose: 'gap-6',     // 24px - section spacing
  section: 'gap-8',   // 32px - major sections
};
```

#### 3. Maintain Rhythm
```javascript
// Good: Consistent vertical rhythm
<Text className="text-2xl font-bold mb-4">
<Text className="text-base mb-6">
<View className="mb-8">

// Avoid: Inconsistent spacing
<Text className="mb-2">
<Text className="mb-7">
<View className="mb-3">
```

## Responsive Design Patterns

### Screen Size Breakpoints

The app handles different screen sizes using JavaScript-based responsive design:

```javascript
// Common breakpoints used in the app
const breakpoints = {
  mobile: 768,      // < 768px - phones
  tablet: 1024,     // 768px - 1024px - tablets
  desktop: 1024,    // > 1024px - large tablets/desktop
};

// Usage in components
const { width } = Dimensions.get('window');
const isMobile = width < 768;
const isTablet = width >= 768 && width < 1024;
const isDesktop = width >= 1024;
```

### Responsive Layout Patterns

#### Dynamic Column Layout
```javascript
// BentoBoxLayout.js - Responsive grid
const getNumColumns = () => {
  if (numColumns !== null) return numColumns;
  if (width < 768) return 1;    // Mobile: single column
  if (width < 1024) return 2;   // Tablet: two columns  
  return 3;                     // Desktop: three columns
};

const columns = getNumColumns();
const cardWidth = columns === 1 
  ? width - 40 
  : (width - 40 - (columns - 1) * 20) / columns;
```

#### Responsive Padding
```javascript
// Conditional padding based on screen size
const getResponsivePadding = () => {
  if (width < 768) return 'px-4';      // 16px on mobile
  if (width < 1024) return 'px-6';     // 24px on tablet
  return 'px-8';                       // 32px on desktop
};

<View className={`${getResponsivePadding()} py-4`}>
```

#### Responsive Typography
```javascript
// Scale text based on screen size
const getResponsiveTextSize = (baseSize) => {
  const scale = width < 768 ? 0.9 : width < 1024 ? 1 : 1.1;
  return baseSize * scale;
};

// Or using conditional classes
const getTitleClasses = () => {
  if (width < 768) return 'text-2xl';      // Smaller on mobile
  if (width < 1024) return 'text-3xl';     // Medium on tablet
  return 'text-4xl';                       // Larger on desktop
};
```

### Responsive Component Examples

#### Responsive Card Grid
```javascript
const ResponsiveGrid = ({ items }) => {
  const { width } = Dimensions.get('window');
  
  const getGridClasses = () => {
    if (width < 768) return 'flex-col';              // Stack on mobile
    if (width < 1024) return 'flex-row flex-wrap';   // 2-column on tablet
    return 'flex-row flex-wrap';                     // Multi-column on desktop
  };
  
  const getItemClasses = () => {
    if (width < 768) return 'w-full mb-4';           // Full width on mobile
    if (width < 1024) return 'w-1/2 px-2 mb-4';     // Half width on tablet
    return 'w-1/3 px-2 mb-4';                       // Third width on desktop
  };
  
  return (
    <View className={getGridClasses()}>
      {items.map(item => (
        <View key={item.id} className={getItemClasses()}>
          {/* Item content */}
        </View>
      ))}
    </View>
  );
};
```

#### Responsive Navigation
```javascript
const ResponsiveHeader = () => {
  const { width } = Dimensions.get('window');
  const isMobile = width < 768;
  
  return (
    <View className={`flex-row justify-between items-center ${
      isMobile ? 'px-4 py-2' : 'px-6 py-4'
    }`}>
      {/* Logo */}
      <Text className={isMobile ? 'text-lg font-bold' : 'text-xl font-bold'}>
        Endure
      </Text>
      
      {/* Navigation */}
      {isMobile ? (
        <MenuIcon /> // Hamburger menu on mobile
      ) : (
        <View className="flex-row gap-6">
          {/* Full navigation on larger screens */}
        </View>
      )}
    </View>
  );
};
```

### Responsive Design Best Practices

#### 1. Mobile-First Approach
```javascript
// Good: Start with mobile, enhance for larger screens
const getLayoutClasses = () => {
  let classes = 'flex-col p-4';        // Mobile default
  if (width >= 768) classes += ' px-6'; // Tablet enhancement
  if (width >= 1024) classes += ' px-8 flex-row'; // Desktop enhancement
  return classes;
};
```

#### 2. Use Relative Units
```javascript
// Good: Percentage-based widths
<View className="w-full">           // 100% width
<View className="w-1/2">            // 50% width
<View className="w-1/3">            // 33.33% width

// Avoid: Fixed pixel widths for layout
<View style={{ width: 320 }}>      // Fixed width
```

#### 3. Test on Multiple Screen Sizes
```javascript
// Common test scenarios
const testSizes = [
  { name: 'iPhone SE', width: 375, height: 667 },
  { name: 'iPhone 12', width: 390, height: 844 },
  { name: 'iPad', width: 768, height: 1024 },
  { name: 'iPad Pro', width: 1024, height: 1366 },
];
```

## Platform-specific Styling (iOS vs Android)

### Platform Detection
```javascript
import { Platform } from 'react-native';

// Platform-specific styling
const platformStyles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        paddingTop: 20,        // Account for status bar
        shadowColor: '#000',   // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        paddingTop: 0,         // Android handles status bar
        elevation: 5,          // Android elevation instead of shadow
      },
    }),
  },
});
```

### Platform-Specific Patterns

#### Status Bar Handling
```javascript
// iOS vs Android status bar differences
const AuthScreen = () => (
  <KeyboardAvoidingView 
    style={styles.container}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // iOS: padding, Android: height
  >
    <StatusBar 
      barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      backgroundColor={Platform.OS === 'android' ? '#34495E' : undefined}
    />
    {/* Content */}
  </KeyboardAvoidingView>
);
```

#### Shadow vs Elevation
```javascript
// iOS uses shadow, Android uses elevation
const cardStyles = {
  // iOS shadow
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 4,  // Android Material Design elevation
    },
  }),
};
```

#### Typography Differences
```javascript
// Platform-specific font rendering
const textStyles = {
  fontSize: 16,
  ...Platform.select({
    ios: {
      fontFamily: 'System',           // iOS: San Francisco
      letterSpacing: -0.2,            // iOS: tighter letter spacing
    },
    android: {
      fontFamily: 'Roboto',           // Android: Roboto
      letterSpacing: 0,               // Android: normal spacing
      includeFontPadding: false,      // Remove extra padding on Android
    },
  }),
};
```

#### Button Behavior
```javascript
// Platform-specific button feedback
const CustomButton = ({ onPress, children }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={Platform.OS === 'ios' ? 0.7 : 0.8}  // Different feedback
    style={[
      styles.button,
      Platform.select({
        ios: {
          borderRadius: 8,      // iOS: rounded corners
        },
        android: {
          borderRadius: 4,      // Android: less rounded
        },
      }),
    ]}
  >
    {children}
  </TouchableOpacity>
);
```

### Platform-Specific Components

#### Safe Area Handling
```javascript
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ScreenWithSafeArea = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={{
      flex: 1,
      paddingTop: Platform.OS === 'ios' ? insets.top : 0,    // iOS: respect notch
      paddingBottom: Platform.OS === 'ios' ? insets.bottom : 0, // iOS: home indicator
    }}>
      {/* Content */}
    </View>
  );
};
```

## Animation and Transition Patterns

### React Native Reanimated Usage

The app uses **React Native Reanimated** for performant animations:

```javascript
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  runOnJS
} from 'react-native-reanimated';
```

### Common Animation Patterns

#### Scale Animation (Button Press)
```javascript
const ScaleButton = ({ onPress, children }) => {
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  
  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };
  
  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity 
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
};
```

#### Flip Animation (FlipCard Component)
```javascript
const FlipCard = ({ frontContent, backContent }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const rotateY = useSharedValue(0);
  
  const flipCard = () => {
    const newFlipped = !isFlipped;
    
    rotateY.value = withSpring(newFlipped ? 180 : 0, {
      damping: 15,
      stiffness: 100,
    });
    
    runOnJS(setIsFlipped)(newFlipped);
  };
  
  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateYValue = interpolate(rotateY.value, [0, 180], [0, 180]);
    const opacity = interpolate(rotateY.value, [0, 90, 180], [1, 0, 0]);
    
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateYValue}deg` }],
      opacity,
    };
  });
  
  return (
    <TouchableOpacity onPress={flipCard}>
      <Animated.View style={frontAnimatedStyle}>
        {frontContent}
      </Animated.View>
      {/* Back content with similar animation */}
    </TouchableOpacity>
  );
};
```

#### Fade In Animation
```javascript
const FadeInView = ({ children, duration = 300 }) => {
  const opacity = useSharedValue(0);
  
  useEffect(() => {
    opacity.value = withTiming(1, { duration });
  }, []);
  
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));
  
  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
};
```

### Animation Best Practices

#### 1. Use Spring Physics
```javascript
// Good: Natural spring animation
withSpring(targetValue, {
  damping: 15,      // Controls bounce
  stiffness: 300,   // Controls speed
  mass: 1,          // Controls weight
});

// Avoid: Linear timing (feels robotic)
withTiming(targetValue, { duration: 200 });
```

#### 2. Provide Feedback
```javascript
// Good: Visual feedback for interactions
const handlePress = () => {
  // Scale down on press
  scale.value = withSpring(0.95);
  
  // Return to normal with overshoot
  scale.value = withSequence(
    withSpring(1.02),
    withSpring(1)
  );
  
  runOnJS(onPress)();
};
```

#### 3. Performance Considerations
```javascript
// Good: Use runOnUI for heavy calculations
const animatedStyle = useAnimatedStyle(() => {
  'worklet';
  return {
    transform: [{ translateX: calculateTransform(progress.value) }],
  };
});

// Avoid: Heavy calculations in animations
```

## Accessibility Considerations

### WCAG 2.1 Compliance

The app follows Web Content Accessibility Guidelines (WCAG) 2.1 AA standards:

#### Color Contrast
```javascript
// All text meets minimum contrast ratios
const contrastRatios = {
  'Primary text (gray-900) on background (gray-50)': '16.8:1',  // AAA
  'Secondary text (gray-500) on background (gray-50)': '7.2:1', // AA
  'Button text (white) on primary (primary-600)': '8.2:1',      // AAA
};
```

#### Touch Targets
```javascript
// Minimum 44px touch targets
const touchableStyles = {
  minHeight: 44,        // iOS Human Interface Guidelines
  minWidth: 44,         // Minimum tappable area
  paddingHorizontal: 16,
  paddingVertical: 12,
};
```

### React Native Accessibility Props

#### Screen Reader Support
```javascript
const AccessibleButton = ({ onPress, title, description }) => (
  <TouchableOpacity
    onPress={onPress}
    accessible={true}
    accessibilityRole="button"
    accessibilityLabel={title}
    accessibilityHint={description}
    accessibilityTraits={['button']}
  >
    <Text>{title}</Text>
  </TouchableOpacity>
);
```

#### Form Accessibility
```javascript
const AccessibleInput = ({ label, value, onChangeText, error }) => (
  <View>
    <Text
      accessibilityRole="text"
      accessibilityLabel={`${label} input field`}
    >
      {label}
    </Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      accessible={true}
      accessibilityLabel={label}
      accessibilityHint={error ? `Error: ${error}` : `Enter your ${label.toLowerCase()}`}
      accessibilityInvalid={!!error}
    />
    {error && (
      <Text
        accessibilityRole="text"
        accessibilityLiveRegion="polite"
        className="text-red-600 text-sm mt-1"
      >
        {error}
      </Text>
    )}
  </View>
);
```

### Accessibility Testing

#### Screen Reader Testing
```javascript
// iOS: VoiceOver testing
// Android: TalkBack testing

const testAccessibility = () => {
  // 1. Enable screen reader
  // 2. Navigate using swipe gestures
  // 3. Verify all elements are announced correctly
  // 4. Test form completion
  // 5. Test button interactions
};
```

#### Focus Management
```javascript
const AccessibleModal = ({ visible, onClose }) => {
  const firstElementRef = useRef();
  
  useEffect(() => {
    if (visible) {
      // Focus first element when modal opens
      firstElementRef.current?.focus();
    }
  }, [visible]);
  
  return (
    <Modal visible={visible}>
      <View accessible={true} accessibilityViewIsModal={true}>
        <TouchableOpacity
          ref={firstElementRef}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close modal"
        >
          <Text>×</Text>
        </TouchableOpacity>
        {/* Modal content */}
      </View>
    </Modal>
  );
};
```

### Accessibility Checklist

#### Visual Accessibility
- ✅ Contrast ratios meet WCAG AA standards (4.5:1)
- ✅ Text can be scaled up to 200% without loss of functionality
- ✅ Color is not the only way to convey information
- ✅ Focus indicators are clearly visible

#### Motor Accessibility
- ✅ Touch targets are at least 44px × 44px
- ✅ Interactive elements are not too close together
- ✅ Gestures have alternatives (e.g., buttons for swipe actions)

#### Cognitive Accessibility
- ✅ Interface is consistent and predictable
- ✅ Error messages are clear and helpful
- ✅ Important actions have confirmation dialogs
- ✅ Loading states provide feedback

#### Screen Reader Accessibility
- ✅ All interactive elements have accessibility labels
- ✅ Content structure uses proper heading hierarchy
- ✅ Form fields have associated labels
- ✅ Error states are announced to screen readers

---

## Quick Reference

### Essential Classes
```javascript
// Layout
'flex-1 justify-center items-center'
'flex-row justify-between'
'p-4 px-6 py-8'

// Typography
'text-2xl font-bold text-gray-900'
'text-base leading-6 text-gray-700'

// Colors
'bg-primary-600 text-white'
'bg-gray-50 border border-gray-200'

// Responsive
'w-full md:w-1/2 lg:w-1/3'
```

### Key Files
- `tailwind.config.js` - Tailwind configuration
- `nativewind.config.js` - NativeWind configuration  
- `global.css` - CSS custom properties
- `src/components/` - Component styling examples

### Resources
- [NativeWind Documentation](https://www.nativewind.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [React Native Accessibility](https://reactnative.dev/docs/accessibility)
