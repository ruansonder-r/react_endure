const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configure Metro resolver to handle .mjs files and other extensions
config.resolver.sourceExts.push('mjs', 'cjs');
config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'mjs');

// Handle Firebase and other module resolution issues
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];

// Add platform-specific extensions
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Handle unstable_enablePackageExports for React Navigation
config.resolver.unstable_enablePackageExports = true;

// Add resolver for problematic packages
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Fix Firebase postinstall.mjs issue
  if (moduleName === './postinstall.mjs') {
    return {
      type: 'empty',
    };
  }
  
  // Default resolver
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
