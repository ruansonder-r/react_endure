const fs = require('fs');
const path = require('path');

// List of files to validate
const filesToValidate = [
  'App.js',
  'src/config/firebase.js',
  'src/components/Button.js',
  'src/components/Card.js',
  'src/components/Input.js',
  'src/contexts/AuthContext.js',
  'src/screens/AuthScreen.js',
  'src/screens/DashboardScreen.js',
  'src/screens/QuizScreen.js',
  'src/screens/ArticlesScreen.js',
  'src/screens/ArticleDetailScreen.js',
  'src/screens/ExerciseTrackerScreen.js',
  'src/screens/AdminScreen.js',
  'src/navigation/AppNavigator.js',
  'src/utils/quizUtils.js'
];

console.log('Validating app files...\n');

let allValid = true;

filesToValidate.forEach(file => {
  try {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      // Basic syntax check - try to parse as JavaScript
      require('@babel/parser').parse(content, {
        sourceType: 'module',
        plugins: ['jsx']
      });
      console.log(`✅ ${file} - Valid`);
    } else {
      console.log(`❌ ${file} - File not found`);
      allValid = false;
    }
  } catch (error) {
    console.log(`❌ ${file} - Syntax error: ${error.message}`);
    allValid = false;
  }
});

console.log('\n' + (allValid ? '🎉 All files are valid!' : '❌ Some files have issues.'));

// Check package.json
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('✅ package.json - Valid JSON');
} catch (error) {
  console.log(`❌ package.json - Invalid JSON: ${error.message}`);
  allValid = false;
}

// Check babel.config.js
try {
  const babelConfig = fs.readFileSync('babel.config.js', 'utf8');
  console.log('✅ babel.config.js - Valid');
} catch (error) {
  console.log(`❌ babel.config.js - Error: ${error.message}`);
  allValid = false;
}

// Check nativewind.config.js
try {
  const nativewindConfig = fs.readFileSync('nativewind.config.js', 'utf8');
  console.log('✅ nativewind.config.js - Valid');
} catch (error) {
  console.log(`❌ nativewind.config.js - Error: ${error.message}`);
  allValid = false;
}

console.log('\n' + (allValid ? '🎉 App validation successful!' : '❌ App validation failed.'));
