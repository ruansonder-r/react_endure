# Components Guide

This comprehensive guide covers all the UI building blocks (components) in the Endure Fitness App. These are reusable pieces of interface that can be combined to create screens and features.

## Understanding Components

### What are Components?
Components are like custom LEGO blocks for building user interfaces. Instead of writing the same button or input field code over and over, you create a component once and reuse it everywhere.

**Non-React Analogy**: Think of components like templates in a word processor. You create a "business letter template" once, then use it to create many different letters by just changing the content.

### Component Benefits
- **Consistency**: All buttons look and behave the same way
- **Reusability**: Write once, use everywhere
- **Maintainability**: Fix a bug in one place, it's fixed everywhere
- **Customization**: Same component, different styles or behaviors

## Component Hierarchy

The Endure app has **8 main UI components** organized by complexity:

### Basic Components (Building Blocks)
1. **Button** - Simple button for basic actions
2. **Input** - Form input fields with labels and validation
3. **Card** - Container for grouping content
4. **LoadingSpinner** - Shows loading state

### Advanced Components (Interactive)
5. **GlassyButton** - Modern button with animations and glass effects
6. **FlipCard** - Interactive card that flips to show different content
7. **QuizSegment** - Specialized quiz question component with progress
8. **BentoBoxLayout** - Dynamic grid layout for articles

## Detailed Component Reference

---

## 1. Button.js - Basic Action Button

### Purpose
A simple, reliable button component for standard actions throughout the app.

### Key Features
- **4 Visual Variants**: Primary, secondary, outline, danger
- **3 Sizes**: Small, medium, large
- **Loading State**: Shows spinner when processing
- **Disabled State**: Prevents interaction when needed
- **Custom Styling**: Accepts custom styles and className

### Usage Examples
```javascript
// Basic button
<Button title="Save" onPress={handleSave} />

// Different variants
<Button title="Delete" variant="danger" onPress={handleDelete} />
<Button title="Cancel" variant="outline" onPress={handleCancel} />

// With loading state
<Button 
  title="Saving..." 
  loading={isSaving} 
  disabled={isSaving}
  onPress={handleSave} 
/>

// Different sizes
<Button title="Small" size="small" />
<Button title="Large" size="large" />
```

### Visual Variants
- **Primary**: Main action button (dark blue background)
- **Secondary**: Alternative action (yellow/gold background)  
- **Outline**: Subtle action (transparent with border)
- **Danger**: Destructive action (red background)

### Props Reference
```javascript
{
  title: string,           // Button text
  onPress: function,       // What happens when pressed
  variant: string,         // 'primary', 'secondary', 'outline', 'danger'
  size: string,           // 'small', 'medium', 'large'
  disabled: boolean,      // Whether button can be pressed
  loading: boolean,       // Shows spinner instead of text
  style: object          // Custom styling
}
```

### When to Use
- Standard form submissions
- Navigation actions
- Simple confirmations
- Basic interactions

**Non-React Analogy**: Like a standard push button - reliable, straightforward, gets the job done.

---

## 2. Input.js - Form Input Field

### Purpose
A standardized form input component with labels, validation, and consistent styling.

### Key Features
- **Label Support**: Optional field labels
- **Error Display**: Shows validation errors with red styling
- **Input Types**: Text, password, email, numeric, multiline
- **Placeholder Text**: Helpful hints for users
- **Consistent Styling**: Matches app design system

### Usage Examples
```javascript
// Basic text input
<Input
  label="Name"
  value={name}
  onChangeText={setName}
  placeholder="Enter your name"
/>

// Password input
<Input
  label="Password"
  value={password}
  onChangeText={setPassword}
  placeholder="Enter password"
  secureTextEntry={true}
/>

// Email input with validation
<Input
  label="Email"
  value={email}
  onChangeText={setEmail}
  placeholder="you@example.com"
  keyboardType="email-address"
  error={emailError}
/>

// Multiline text area
<Input
  label="Description"
  value={description}
  onChangeText={setDescription}
  placeholder="Tell us about your goals..."
  multiline={true}
  numberOfLines={4}
/>
```

### Input Types
- **Text**: Default text input
- **Email**: Email keyboard and validation
- **Numeric**: Number pad keyboard
- **Password**: Hidden text input
- **Multiline**: Text area for longer content

### Props Reference
```javascript
{
  label: string,              // Field label text
  value: string,              // Current input value
  onChangeText: function,     // Called when text changes
  placeholder: string,        // Hint text
  secureTextEntry: boolean,   // Hide text (passwords)
  multiline: boolean,         // Allow multiple lines
  numberOfLines: number,      // Height for multiline
  error: string,             // Error message to display
  keyboardType: string,      // 'default', 'email-address', 'numeric'
  autoCapitalize: string     // 'none', 'sentences', 'words', 'characters'
}
```

### Error Handling
When an error is provided, the input automatically:
- Changes border to red
- Adds red background tint
- Shows error message below input
- Updates accessibility labels

### When to Use
- All form inputs (login, registration, admin forms)
- Search fields
- User profile editing
- Any data entry

**Non-React Analogy**: Like a standardized form field in a paper document - has a label, space for writing, and can show if something's wrong.

---

## 3. Card.js - Content Container

### Purpose
A flexible container component for grouping related content with consistent styling and spacing.

### Key Features
- **4 Visual Variants**: Default, primary, secondary, elevated
- **Optional Header**: Title and subtitle support
- **Flexible Content**: Can contain any other components
- **Consistent Spacing**: Standardized padding and margins
- **Shadow Effects**: Different elevation levels

### Usage Examples
```javascript
// Basic card
<Card>
  <Text>Any content goes here</Text>
</Card>

// Card with title
<Card title="Workout Summary">
  <Text>Today's exercises...</Text>
</Card>

// Card with title and subtitle
<Card 
  title="Beginner Plan" 
  subtitle="Perfect for getting started"
>
  <Text>Exercise details...</Text>
</Card>

// Different variants
<Card variant="primary" title="Your Recommendation">
  <Text>Recommended workout plan</Text>
</Card>

<Card variant="elevated" title="Featured Article">
  <Text>Article preview...</Text>
</Card>
```

### Visual Variants
- **Default**: Clean white background, subtle border
- **Primary**: Highlighted with brand colors
- **Secondary**: Alternative highlighting
- **Elevated**: Higher shadow, more prominent

### Props Reference
```javascript
{
  children: ReactNode,        // Content inside the card
  style: object,             // Custom styling
  title: string,             // Optional header title
  subtitle: string,          // Optional header subtitle
  variant: string           // 'default', 'primary', 'secondary', 'elevated'
}
```

### When to Use
- Grouping related information
- Creating sections within screens
- Highlighting important content
- Organizing dashboard elements

**Non-React Analogy**: Like a folder or envelope that holds related documents together and makes them look organized.

---

## 4. LoadingSpinner.js - Loading Indicator

### Purpose
A simple, consistent loading indicator to show users that something is happening behind the scenes.

### Key Features
- **Custom Message**: Personalized loading text
- **Size Options**: Small or large spinner
- **Centered Layout**: Automatically centers on screen
- **Consistent Styling**: Matches app theme
- **Accessibility**: Proper screen reader support

### Usage Examples
```javascript
// Basic loading spinner
<LoadingSpinner />

// With custom message
<LoadingSpinner message="Loading articles..." />

// Different sizes
<LoadingSpinner message="Processing..." size="small" />
<LoadingSpinner message="Loading your workout..." size="large" />
```

### Props Reference
```javascript
{
  message: string,           // Text to show below spinner (default: "Loading...")
  size: string              // 'small' or 'large' (default: 'large')
}
```

### When to Use
- Loading data from Firebase
- Processing user actions
- Screen transitions
- Any waiting state

**Non-React Analogy**: Like an hourglass or "please wait" sign - tells users something is happening and they should wait.

---

## 5. GlassyButton.js - Premium Interactive Button

### Purpose
An advanced button component with smooth animations, glass-morphism effects, and premium feel for important actions.

### Key Features
- **Glass Morphism**: Modern translucent glass effect
- **Smooth Animations**: Scale and opacity transitions
- **4 Variants**: Primary, secondary, outline, danger
- **3 Sizes**: Small, medium, large
- **Gradient Backgrounds**: Multi-color gradients
- **Press Animations**: Satisfying tactile feedback
- **Loading States**: Animated loading spinner
- **Accessibility**: Full screen reader support

### Usage Examples
```javascript
// Basic glassy button
<GlassyButton title="Start Workout" onPress={handleStart} />

// Different variants with animations
<GlassyButton 
  title="Complete Quiz" 
  variant="secondary" 
  size="large"
  onPress={handleComplete} 
/>

// Full width button
<GlassyButton 
  title="Sign In" 
  variant="primary"
  fullWidth={true}
  onPress={handleSignIn}
/>

// With loading state
<GlassyButton 
  title="Saving..."
  loading={isSaving}
  disabled={isSaving}
  onPress={handleSave}
/>
```

### Animation Features
- **Press Down**: Button scales to 95% and fades slightly
- **Release**: Springs back to normal size with subtle overshoot
- **Loading**: Smooth transition to spinner
- **Disabled**: Fades to 40% opacity

### Visual Variants
- **Primary**: Dark blue gradient with white text
- **Secondary**: Gold gradient with dark text
- **Outline**: Transparent with white border and dark text
- **Danger**: Red gradient with white text

### Props Reference
```javascript
{
  title: string,              // Button text
  onPress: function,          // Press handler
  variant: string,           // 'primary', 'secondary', 'outline', 'danger'
  size: string,              // 'small', 'medium', 'large'
  disabled: boolean,         // Disable interaction
  loading: boolean,          // Show loading spinner
  style: object,             // Custom styling
  textStyle: object,         // Custom text styling
  fullWidth: boolean         // Expand to full container width
}
```

### When to Use
- Primary call-to-action buttons
- Form submissions
- Important navigation
- Premium features
- Quiz interactions

**Non-React Analogy**: Like a high-end touch panel or premium car button - beautiful, responsive, and feels expensive to interact with.

---

## 6. FlipCard.js - Interactive Flip Animation

### Purpose
An animated card component that flips to reveal different content on front and back sides, creating engaging interactive experiences.

### Key Features
- **3D Flip Animation**: Smooth Y-axis rotation with perspective
- **Dual Content**: Separate front and back content areas
- **Touch Interaction**: Tap to flip between sides
- **Spring Animation**: Natural bouncy flip movement
- **Scale Feedback**: Subtle scale animation on flip
- **State Tracking**: Knows which side is currently showing
- **Customizable**: Custom styling for both sides

### Usage Examples
```javascript
// Basic flip card
const frontContent = (
  <View style={{ padding: 20 }}>
    <Text>Front Side Content</Text>
  </View>
);

const backContent = (
  <View style={{ padding: 20 }}>
    <Text>Back Side Content</Text>
    <Button title="Action" onPress={handleAction} />
  </View>
);

<FlipCard 
  frontContent={frontContent}
  backContent={backContent}
  onFlip={(isFlipped) => console.log('Card flipped:', isFlipped)}
/>

// Exercise tracker usage
<FlipCard
  frontContent={exerciseSummary}
  backContent={exerciseActions}
  style={{ marginBottom: 16 }}
/>
```

### Props Reference
```javascript
{
  frontContent: ReactNode,    // Content for front side
  backContent: ReactNode,     // Content for back side
  style: object,             // Container styling
  cardStyle: object,         // Card-specific styling
  onFlip: function,          // Callback when card flips (receives isFlipped boolean)
  initialFlipped: boolean    // Start on back side if true
}
```

### Use Cases in App
- **Exercise Tracker**: Front shows exercise info, back shows actions
- **Workout Cards**: Front shows summary, back shows details
- **Article Previews**: Front shows image, back shows content
- **Interactive Elements**: Any dual-state content

### When to Use
- When you have two related pieces of content
- For interactive discovery experiences
- To save screen space while providing more info
- For engaging user interactions
- When you want to surprise and delight users

**Non-React Analogy**: Like a playing card or photo that you flip over to see what's on the other side - but with smooth, satisfying animation.

---

## 7. QuizSegment.js - Quiz Question Interface

### Purpose
A specialized component for displaying quiz questions with progress tracking, answer selection, and beautiful gradient backgrounds.

### Key Features
- **Dynamic Gradients**: 8 different gradient combinations that cycle
- **Progress Tracking**: Visual progress bar and percentage
- **Answer Selection**: Interactive answer buttons with selection states
- **Question Numbering**: Clear question progression
- **Glass Morphism**: Modern translucent effects
- **Responsive Design**: Adapts to different screen sizes
- **Visual Feedback**: Selected answers are clearly highlighted

### Usage Examples
```javascript
// Quiz question with all features
<QuizSegment
  question="What is your primary fitness goal?"
  options={[
    'Build muscle mass',
    'Lose weight', 
    'Improve endurance',
    'General health'
  ]}
  selectedAnswer={selectedAnswer}
  onAnswerSelect={setSelectedAnswer}
  questionNumber={1}
  totalQuestions={5}
  progress={0.2}
/>
```

### Props Reference
```javascript
{
  question: string,              // Question text to display
  options: array,               // Array of answer option strings
  selectedAnswer: string,       // Currently selected answer (index as string)
  onAnswerSelect: function,     // Called when answer is selected
  questionNumber: number,       // Current question number (1-based)
  totalQuestions: number,       // Total number of questions
  progress: number,            // Progress as decimal (0.0 to 1.0)
  style: object               // Custom container styling
}
```

### When to Use
- Fitness assessment quiz
- Any multi-question survey
- Progressive data collection
- Interactive questionnaires
- Onboarding flows

**Non-React Analogy**: Like a high-tech survey form or quiz show interface - visually engaging, clear progress tracking, and satisfying to interact with.

---

## 8. BentoBoxLayout.js - Dynamic Grid Layout

### Purpose
A sophisticated grid layout component that arranges articles in a Pinterest-style "bento box" layout with responsive columns and interactive flip cards.

### Key Features
- **Responsive Columns**: Auto-adjusts columns based on screen size
- **Flip Card Integration**: Each article is an interactive flip card
- **Dynamic Gradients**: Varied visual styling for each article
- **Responsive Design**: Mobile (1 col), tablet (2 col), desktop (3 col)
- **Image Loading**: Handles article images with fallbacks
- **Interactive Navigation**: Tap to navigate to article details
- **Masonry Layout**: Pinterest-style staggered grid

### Usage Examples
```javascript
// Basic article grid
<BentoBoxLayout 
  articles={articles}
  onArticlePress={handleArticlePress}
/>

// Custom column count
<BentoBoxLayout 
  articles={articles}
  onArticlePress={handleArticlePress}
  numColumns={2}
/>

// Article data format
const articles = [
  {
    id: '1',
    title: 'HIIT Training Guide',
    description: 'Complete guide to high intensity training...',
    image: 'https://example.com/image.jpg',
    author: 'Dr. Smith',
    readTime: '5 min read'
  }
];
```

### Props Reference
```javascript
{
  articles: array,           // Array of article objects
  onArticlePress: function,  // Called when article is tapped
  numColumns: number        // Force specific column count (optional)
}
```

### When to Use
- Article listing screens
- Content discovery interfaces
- Media galleries
- Product catalogs
- Any grid-based content display

**Non-React Analogy**: Like a magazine layout or Pinterest board - visually appealing grid where each item can be interacted with to reveal more information.

## Component Design System

### Design Tokens
The app uses a consistent design system across all components:

#### Colors
- **Primary**: `#34495E` (Dark blue-gray)
- **Secondary**: `#F1C40F` (Gold/yellow)
- **Background**: `#FDF6E3` (Cream/off-white)
- **Text**: `#3a3028` (Dark brown)
- **Border**: `rgba(255, 255, 255, 0.3)` (Translucent white)

#### Typography
- **Small**: 14px font size
- **Medium**: 16px font size  
- **Large**: 18px font size
- **Weight**: 400 (normal), 600 (semi-bold), 700 (bold)

#### Spacing
- **Small**: 8px padding/margin
- **Medium**: 16px padding/margin
- **Large**: 24px padding/margin
- **XL**: 32px padding/margin

#### Border Radius
- **Small**: 8px border radius
- **Medium**: 12px border radius
- **Large**: 16px border radius
- **XL**: 20px+ border radius

## Common Component Patterns

### Props Pattern
All components follow a consistent props pattern:
```javascript
{
  // Content props
  title: string,
  children: ReactNode,
  
  // Behavior props  
  onPress: function,
  disabled: boolean,
  loading: boolean,
  
  // Style props
  variant: string,
  size: string,
  style: object,
  
  // Additional props
  ...otherProps
}
```

### State Management
Components manage their own internal state but receive data from parent components:
```javascript
// Parent manages data
const [inputValue, setInputValue] = useState('');

// Component handles UI state
<Input 
  value={inputValue}           // Parent data
  onChangeText={setInputValue} // Parent updater
  // Component handles focus, validation display, etc.
/>
```

### Error Handling
Components gracefully handle missing or invalid props:
```javascript
// Default values prevent crashes
const Button = ({ 
  title = 'Button',          // Default text
  onPress = () => {},        // Default no-op function
  variant = 'primary',       // Default style
  disabled = false           // Default enabled
}) => {
  // Component implementation
};
```

## Performance Considerations

### Optimization Strategies
- **Memo**: Components use React.memo for expensive renders
- **Callbacks**: Event handlers are memoized to prevent re-renders
- **Animations**: Use native driver for 60fps animations
- **Images**: Lazy loading and caching for better performance

### Memory Management
- **Cleanup**: Animation listeners are cleaned up on unmount
- **State**: Local state is kept minimal
- **Props**: Destructuring prevents unnecessary re-renders

## Accessibility Features

### Screen Reader Support
All components include:
- **Proper Labels**: Descriptive accessibility labels
- **Role Attributes**: Correct semantic roles
- **State Announcements**: Loading, error, success states
- **Focus Management**: Proper tab order and focus indicators

### Accessibility Examples
```javascript
// Button with accessibility
<Button 
  title="Save Document"
  accessibilityLabel="Save the current document"
  accessibilityHint="Saves your changes and returns to document list"
  accessibilityRole="button"
/>

// Input with accessibility  
<Input
  label="Email Address"
  accessibilityLabel="Email address input field"
  accessibilityRequired={true}
/>
```

## Using Components Effectively

### Best Practices
1. **Use the Right Component**: Choose based on functionality needed
2. **Follow Props API**: Use props as designed, don't work around them
3. **Combine Components**: Build complex UIs by combining simple components
4. **Test Interactions**: Verify that all user interactions work correctly
5. **Handle Edge Cases**: Account for loading, error, and empty states

### Common Mistakes to Avoid
1. **Don't Modify Components Directly**: Use props for customization
2. **Don't Skip Error Handling**: Always handle loading and error states
3. **Don't Ignore Accessibility**: Include proper labels and roles
4. **Don't Override Core Styles**: Work with the design system
5. **Don't Forget Mobile**: Test on different screen sizes

This component system provides a solid foundation for building consistent, accessible, and maintainable user interfaces throughout the Endure Fitness App.
