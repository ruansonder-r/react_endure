# Screens Guide

This comprehensive guide covers all the screens in the Endure Fitness App, explaining their purpose, functionality, and how they work together to create the user experience.

## Overview

The app contains **10 main screens** that handle different aspects of the fitness experience:

1. **AuthScreen** - User login and registration
2. **DashboardScreen** - Main home screen after login
3. **QuizScreen** - Fitness assessment quiz
4. **ArticlesScreen** - Fitness articles listing
5. **ArticleDetailScreen** - Individual article reading
6. **ExerciseTrackerScreen** - Workout logging interface
7. **ExerciseListScreen** - Browse recommended exercises
8. **ExerciseDetailScreen** - Detailed exercise instructions
9. **AdminScreen** - Content management panel (admin only)
10. **ComponentDemoScreen** - UI component showcase (admin only)

## Screen Flow and Navigation

### User Journey Map
```
[Auth Screen] → Login/Signup
     ↓
[Dashboard] → Central hub with options
     ├── [Quiz Screen] → Assessment → [Exercise List] → [Exercise Detail]
     ├── [Articles Screen] → [Article Detail]
     ├── [Exercise Tracker] → Log workouts
     └── [Admin Panel] (if admin) → [Component Demo]
```

### Authentication Flow
- **Unauthenticated users**: Only see `AuthScreen`
- **Authenticated users**: Access all main features
- **Admin users**: Additional access to `AdminScreen` and `ComponentDemoScreen`

## Detailed Screen Breakdown

---

## 1. AuthScreen.js - Login & Registration

### Purpose
The entry point for all users. Handles user authentication with a beautiful, modern interface.

### Key Features
- **Dual Mode**: Switch between login and signup
- **Modern UI**: Glass-morphism design with gradient backgrounds
- **Form Validation**: Ensures email and password are provided
- **Error Handling**: Shows user-friendly error messages
- **Responsive Design**: Works on all screen sizes

### UI Components Used
- `LinearGradient` - Beautiful purple-to-blue background
- `GlassyButton` - Modern glass-effect buttons
- `Input` - Custom form inputs with labels
- `KeyboardAvoidingView` - Prevents keyboard from covering inputs

### Code Flow
1. User enters email and password
2. Toggles between login/signup mode
3. Form validation checks for empty fields
4. Calls `AuthContext` login/signup functions
5. Firebase handles authentication
6. Success → Navigate to Dashboard
7. Error → Show alert with error message

### Non-React Developer Notes
Think of this like a login page on a website, but with mobile-specific considerations like keyboard handling and touch interactions.

---

## 2. DashboardScreen.js - Main Home Screen

### Purpose
The central hub where users land after logging in. Shows personalized content and navigation to all major features.

### Key Features
- **Personalized Welcome**: Greets user by name
- **Recommendation Display**: Shows current fitness plan based on quiz results
- **Quick Actions**: Buttons to access major features
- **Conditional UI**: Different content based on user status (taken quiz or not)
- **Admin Access**: Special admin panel button for administrators

### Layout Structure
```
Header (Welcome + Logout)
├── Recommendation Card (if user has taken quiz)
│   ├── Current plan display
│   ├── "View Exercises" button
│   └── "Retake Quiz" button
├── OR "Get Started" Card (if no quiz taken)
│   └── "Take Quiz" button
└── Feature Cards
    ├── Articles Card → ArticlesScreen
    ├── Exercise Tracker Card → ExerciseTrackerScreen
    └── Admin Panel Card (if admin) → AdminScreen
```

### Data Sources
- **User Info**: From `AuthContext` (name, admin status, current recommendation)
- **Quiz Status**: Whether user has taken quiz and has recommendations
- **Navigation**: Links to all major app sections

### Non-React Developer Notes
This is like the homepage of a website - it shows an overview and provides links to different sections. The content changes based on the logged-in user's data.

---

## 3. QuizScreen.js - Fitness Assessment

### Purpose
Multi-question fitness assessment that determines personalized workout recommendations.

### Key Features
- **Dynamic Questions**: Loads questions from Firebase database
- **Progress Tracking**: Shows current question number and progress bar
- **Answer Storage**: Keeps track of all user responses
- **Score Calculation**: Calculates recommendation based on total score
- **Navigation**: Previous/Next buttons with validation
- **Smart Submission**: Only allows submission when all questions answered

### UI Components Used
- `QuizSegment` - Custom component for displaying questions and options
- `GlassyButton` - Navigation and submission buttons
- Progress indicator - Visual feedback of quiz completion

### Code Flow
1. Load questions from Firebase `quizQuestions` collection
2. Sort questions by order field
3. Display questions one at a time
4. Store answers in local state object
5. Navigate between questions with Previous/Next
6. Calculate total score from answers
7. Match score to recommendation from `recommendationMappings`
8. Update user's recommendation in Firebase
9. Navigate to ExerciseList with new recommendation

### Error Handling
- Loading state while fetching questions
- Error alerts if questions can't be loaded
- Graceful fallback to dashboard if no questions exist
- Prevents submission with incomplete answers

### Non-React Developer Notes
Like a survey form that shows one question at a time, saves all answers, and then uses those answers to recommend something specific to the user.

---

## 4. ArticlesScreen.js - Content Library

### Purpose
Displays a grid of fitness articles using a modern "bento box" layout for easy browsing.

### Key Features
- **Dynamic Content**: Loads articles from Firebase `articles` collection
- **Modern Layout**: Uses `BentoBoxLayout` component for visually appealing grid
- **Content Preview**: Shows title, excerpt, author, and read time
- **Image Support**: Displays article featured images
- **Chronological Order**: Articles sorted by creation date (newest first)

### UI Components Used
- `BentoBoxLayout` - Custom grid layout component
- `LoadingSpinner` - Shows while loading articles

### Data Flow
1. Load articles from Firebase on component mount
2. Transform article data for `BentoBoxLayout` component
3. Display articles in responsive grid layout
4. Handle article selection → Navigate to `ArticleDetailScreen`

### Data Transformation
Converts Firebase article format to component-expected format:
```javascript
// Firebase format → Component format
{
  title: article.title,
  description: article.excerpt || article.content.substring(0, 150),
  image: article.imageUrl,
  author: article.author || 'Endure Team',
  readTime: article.readTime || '5 min read'
}
```

### Non-React Developer Notes
Like a blog homepage or news feed - shows a grid of articles with previews, and clicking any article takes you to the full article page.

---

## 5. ArticleDetailScreen.js - Article Reader

### Purpose
Full-screen article reading experience with support for rich media content.

### Key Features
- **Rich Content**: Displays full article with title, content, and metadata
- **Media Support**: Images and videos (platform-dependent)
- **Cross-Platform**: Different video handling for web vs mobile
- **Publication Info**: Shows creation date and author information
- **Clean Layout**: Card-based design for easy reading

### Media Handling
- **Images**: Standard image display across all platforms
- **Videos**: 
  - Web: Uses HTML5 `<video>` element
  - Mobile: Uses `expo-video` VideoView component
  - Fallback: Shows message if video not supported

### Code Flow
1. Receive article data from navigation parameters
2. Display article title and metadata
3. Show featured image if available
4. Show video if available (with platform detection)
5. Display full article content
6. Handle media loading errors gracefully

### Non-React Developer Notes
Like a blog post page - shows the full article content with any associated images or videos. The tricky part is handling video differently on different platforms (web vs mobile).

---

## 6. ExerciseTrackerScreen.js - Workout Logger

### Purpose
Interactive workout logging system with animated cards and beautiful visual feedback.

### Key Features
- **Exercise Logging**: Form to add new workout sessions
- **Visual History**: Animated flip cards showing logged exercises
- **Gradient Design**: Beautiful gradient backgrounds and animations
- **User-Specific Data**: Only shows exercises logged by current user
- **Delete Functionality**: Swipe or tap to delete logged exercises
- **Empty State**: Encouraging message when no exercises logged yet

### UI Components Used
- `FlipCard` - Custom animated flip cards for exercise display
- `GlassyButton` - Form submission and action buttons
- `Input` - Exercise name and duration inputs
- `LinearGradient` - Beautiful gradient backgrounds

### Animation Features
- **Flip Cards**: Front shows summary, back shows options
- **Color Variety**: Different gradient colors for each exercise card
- **Smooth Transitions**: Tap to flip animation
- **Visual Feedback**: Loading states and confirmation animations

### Data Flow
1. Load user's exercises from Firebase (filtered by userId)
2. Display form for logging new exercises
3. Validate input (exercise name and duration required)
4. Save to Firebase with user ID and timestamp
5. Refresh exercise list
6. Display exercises as animated flip cards
7. Handle delete with confirmation dialog

### Card Interaction
- **Front of Card**: Exercise name, duration, date with colorful gradient
- **Back of Card**: Detailed info with delete button
- **Tap to Flip**: Smooth animation between front and back
- **Color Cycling**: Each card gets different gradient from predefined set

### Non-React Developer Notes
Like a workout diary app - you log exercises and see them displayed in a beautiful, interactive format. The flip card animation makes it feel modern and engaging.

---

## 7. ExerciseListScreen.js - Exercise Browser

### Purpose
Shows recommended exercises based on user's quiz results, with fallback to sample data.

### Key Features
- **Personalized Content**: Exercises filtered by recommendation category
- **Data Fallbacks**: Uses sample data if Firebase has no exercises
- **Exercise Details**: Shows difficulty, target muscles, duration
- **Navigation**: Links to detailed exercise instructions
- **Error Handling**: Graceful fallbacks and user feedback

### Data Sources
1. **Primary**: Firebase `exercises` collection (filtered by recommendation)
2. **Fallback**: Sample exercises from `sampleExercises.js`
3. **Parameters**: Recommendation name passed from previous screen

### UI Layout
```
Header Card (Recommendation Title)
└── Exercise Cards List
    ├── Exercise Name
    ├── Target Muscles (🎯)
    ├── Difficulty Level (📊)
    ├── Duration (⏱️)
    ├── Description Preview
    └── "View Instructions" Button
```

### Error Handling Strategy
1. Try loading from Firebase first
2. If no exercises found → Use sample data
3. If Firebase error → Use sample data
4. If no sample data → Show friendly "coming soon" message
5. Always provide "Back to Dashboard" option

### Non-React Developer Notes
Like a workout program page - shows a list of exercises that are specifically recommended for the user based on their fitness assessment answers.

---

## 8. ExerciseDetailScreen.js - Exercise Instructions

### Purpose
Comprehensive exercise instruction page with detailed guidance, media, and safety information.

### Key Features
- **Complete Instructions**: Step-by-step exercise guidance
- **Rich Media**: Images and videos for demonstration
- **Safety Information**: Tips, common mistakes, safety notes
- **Structured Content**: Organized sections with icons
- **Progression Ideas**: How to advance the exercise
- **Quick Actions**: Add to workout or return to list

### Content Sections
Each section only displays if data is available:

1. **Exercise Header** - Name, target muscles, difficulty, duration, equipment
2. **Media Content** - Images and/or videos
3. **Description** (📋) - What the exercise is
4. **Instructions** (📝) - How to perform it
5. **Step-by-Step** (👣) - Detailed steps
6. **Tips & Form Cues** (💡) - Technique tips
7. **Common Mistakes** (⚠️) - What to avoid
8. **Modifications** (🔄) - Easier/harder variations
9. **Sets & Reps** (📊) - Recommended workout structure
10. **Safety Notes** (🛡️) - Important safety information
11. **Progression** (📈) - How to advance

### Dynamic Content Rendering
- **Conditional Display**: Only shows sections that have content
- **Array Handling**: Lists displayed as bullet points
- **Icon System**: Each section has an associated emoji icon
- **Tag System**: Difficulty, duration, equipment shown as colored tags

### Action Buttons
- **Add to Workout**: Navigate to ExerciseTracker (TODO: integrate better)
- **Back to List**: Return to exercise list

### Non-React Developer Notes
Like a detailed instruction manual page for a specific exercise - has everything you need to know including how to do it safely and correctly, with pictures/videos to help.

---

## 9. AdminScreen.js - Content Management

### Purpose
Comprehensive admin panel for managing all app content including quiz questions, articles, and recommendation mappings.

**Access Control**: Only visible to users with `isAdmin: true` in their user document.

### Key Features
- **Tabbed Interface**: Separate tabs for Questions, Articles, and Mappings
- **CRUD Operations**: Create, Read, Update, Delete for all content types
- **Data Seeding**: Quick setup with sample data
- **Form Validation**: Ensures required fields are filled
- **Real-time Updates**: Changes reflect immediately
- **Component Demo**: Access to UI component showcase

### Tab Structure

#### Questions Tab
- **Create**: Add new quiz questions with options and order
- **View**: List all existing questions
- **Edit**: Modify question text and options
- **Delete**: Remove questions with confirmation
- **Order Management**: Control question sequence

#### Articles Tab
- **Create**: Add articles with title, content, excerpt
- **Media Support**: Image and video URL fields
- **Content Management**: Full article content editing
- **View/Edit/Delete**: Standard CRUD operations

#### Mappings Tab
- **Score Ranges**: Define min/max scores for recommendations
- **Recommendation Text**: Set the actual recommendation message
- **Create/Edit/Delete**: Manage recommendation logic

### Data Seeding Feature
- **One-Click Setup**: `seedAllData()` function
- **Sample Content**: Populates database with quiz questions, articles, exercises
- **Development Helper**: Quickly set up test environment
- **Progress Indication**: Loading state during seeding

### Non-React Developer Notes
Like a content management system (CMS) admin panel - where administrators can add, edit, and delete all the content that users see in the app. Think WordPress admin panel.

---

## 10. ComponentDemoScreen.js - UI Showcase

### Purpose
Developer tool for showcasing and testing custom UI components in isolation.

**Access Control**: Only accessible via AdminScreen, so admin-only.

### Key Features
- **Component Gallery**: Live examples of all custom components
- **Interactive Testing**: Functional buttons and interactions
- **Visual Demonstrations**: Shows components in various states
- **Developer Tool**: Helps with UI development and testing

### Components Showcased

#### Glassy Buttons
- **Variants**: Primary, Secondary, Outline
- **Sizes**: Small, Medium, Large
- **States**: Normal, Loading, Disabled
- **Interactive**: Tap to see alerts

#### Flip Card Animation
- **Sample Content**: Workout of the day example
- **Interactive**: Tap to flip between front and back
- **Styled Content**: Shows both simple and complex card content

#### Quiz Segment
- **Live Example**: Functional quiz question
- **Progress Bar**: Shows progress indication
- **Answer Selection**: Tap to select answers
- **Visual Design**: Demonstrates gradient backgrounds

#### Bento Box Layout
- **Sample Articles**: Realistic article data
- **Navigation**: Taps navigate to actual article detail screen
- **Layout Demo**: Shows responsive grid layout
- **Image Support**: Demonstrates image loading

### Non-React Developer Notes
Like a style guide or component library page - shows all the custom UI pieces in action so developers can see how they work and look before using them in the actual app screens.

---

## Screen Architecture Patterns

### Common Patterns Across Screens

#### 1. Data Loading Pattern
Most screens follow this pattern:
```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  loadData();
}, []);

const loadData = async () => {
  try {
    // Firebase query
    const result = await getDocs(collection(db, 'collectionName'));
    setData(result.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    console.error('Error:', error);
    // Handle error
  } finally {
    setLoading(false);
  }
};
```

#### 2. Navigation Pattern
All screens receive navigation props:
```javascript
const ScreenName = ({ navigation }) => {
  const handleNavigate = () => {
    navigation.navigate('DestinationScreen', { 
      parameterName: parameterValue 
    });
  };
};
```

#### 3. Authentication Context Usage
Most screens access user data:
```javascript
const { user, logout } = useAuth();

// Check user status
if (user.isAdmin) {
  // Show admin features
}
```

#### 4. Error Handling Pattern
Consistent error handling:
```javascript
try {
  // Operation
} catch (error) {
  console.error('Error:', error);
  Alert.alert('Error', 'User-friendly message');
}
```

### Screen Lifecycle

#### Mount → Load → Display → Interact → Navigate

1. **Mount**: Screen component loads
2. **Load**: Fetch data from Firebase
3. **Display**: Render UI with data
4. **Interact**: User performs actions
5. **Navigate**: Move to different screen

### Performance Considerations

#### Loading States
- Show loading spinners during data fetching
- Prevent user actions during loading
- Provide feedback for long operations

#### Error States
- Graceful fallbacks when data loading fails
- User-friendly error messages
- Retry mechanisms where appropriate

#### Memory Management
- Clean up listeners when component unmounts
- Efficient re-rendering with proper state management
- Optimized image loading

## Common Development Tasks

### Adding a New Screen

1. **Create Screen File**: `src/screens/NewScreen.js`
2. **Import in Navigator**: Add to `AppNavigator.js`
3. **Add Navigation Route**: Define screen name and component
4. **Set Header Options**: Configure title and styling
5. **Add Navigation Links**: From other screens
6. **Test Navigation**: Ensure proper flow

### Modifying Existing Screen

1. **Identify Screen**: Find correct file in `src/screens/`
2. **Understand Data Flow**: Check what data the screen uses
3. **Update UI**: Modify JSX and styling
4. **Test Functionality**: Ensure all features still work
5. **Update Navigation**: If screen purpose changes

### Adding Data Loading

1. **Import Firebase**: Add necessary Firestore functions
2. **Add State**: useState for data and loading state
3. **Add Effect**: useEffect to trigger loading
4. **Add Error Handling**: Try/catch with user feedback
5. **Add Loading UI**: Show spinner while loading

This comprehensive guide should help any developer understand how each screen works and how they fit together to create the complete user experience.
