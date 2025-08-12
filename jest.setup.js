// Mock NativeWind
jest.mock('nativewind', () => ({
  styled: {
    View: require('react-native').View,
    Text: require('react-native').Text,
    TouchableOpacity: require('react-native').TouchableOpacity,
    TextInput: require('react-native').TextInput,
    ScrollView: require('react-native').ScrollView,
    FlatList: require('react-native').FlatList,
    Image: require('react-native').Image,
  },
  useColorScheme: () => 'light',
}));

// Mock Firebase
jest.mock('./src/config/firebase', () => ({
  auth: {
    onAuthStateChanged: jest.fn(),
  },
  db: {
    collection: jest.fn(),
    doc: jest.fn(),
  },
}));

// Mock Firebase Auth
jest.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  onAuthStateChanged: jest.fn(),
}));

// Mock Firebase Firestore
jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn(),
  collection: jest.fn(),
  addDoc: jest.fn(),
  getDocs: jest.fn(),
  deleteDoc: jest.fn(),
  updateDoc: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  orderBy: jest.fn(),
}));

// Mock React Navigation
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }) => children,
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
    replace: jest.fn(),
  }),
}));

jest.mock('@react-navigation/native-stack', () => ({
  createNativeStackNavigator: () => ({
    Navigator: ({ children }) => children,
    Screen: ({ children }) => children,
  }),
}));

// Mock Expo modules
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

jest.mock('expo-video', () => ({
  VideoView: 'VideoView',
}), { virtual: true });

// Global mocks
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn((message) => {
    // Suppress react-native-reanimated plugin warnings during tests
    if (typeof message === 'string' && 
        (message.includes('react-native-reanimated/plugin') || 
         message.includes('[Reanimated]') ||
         message.includes('react-native-worklets'))) {
      return;
    }
    console.warn.originalWarn?.(message);
  }),
};

// Mock react-native-reanimated to prevent plugin warnings
jest.mock('react-native-reanimated', () => ({
  ...jest.requireActual('react-native-reanimated'),
  // Prevent the plugin warning by mocking the internal check
  runOnUI: jest.fn(),
  runOnJS: jest.fn(),
}));
