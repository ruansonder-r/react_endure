const { getDefaultConfig } = require('expo/metro-config');
const { bundleModeMetroConfig } = require('react-native-worklets/bundleMode');

const config = getDefaultConfig(__dirname);

// Merge worklets configuration
module.exports = {
  ...config,
  ...bundleModeMetroConfig,
};
