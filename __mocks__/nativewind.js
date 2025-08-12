// Mock for NativeWind
module.exports = {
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
};
