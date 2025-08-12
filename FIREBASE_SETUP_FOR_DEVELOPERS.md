# 🔥 Firebase Setup for Developers

## ⚠️ IMPORTANT SECURITY NOTICE
The original Firebase configuration files containing API keys and secrets have been excluded from this repository for security reasons. You must set up your own Firebase project to run this application.

## 🚀 Quick Setup Steps

### 1. Create Your Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard
4. Enable Authentication and Firestore Database

### 2. Configure Firebase Services

#### Authentication Setup:
1. In Firebase Console → Authentication → Sign-in method
2. Enable "Email/Password" provider
3. Optionally enable other providers (Google, etc.)

#### Firestore Database Setup:
1. In Firebase Console → Firestore Database
2. Create database in test mode (or production mode with proper rules)
3. Note: Firestore rules are provided in `firestore.rules`

### 3. Get Your Firebase Configuration
1. In Firebase Console → Project Settings → General
2. Scroll down to "Your apps" section
3. Click "Web" icon to add a web app
4. Register your app and copy the configuration object

### 4. Create Local Firebase Configuration Files

#### Create `src/config/firebase.js`:
```bash
cp src/config/firebase.template.js src/config/firebase.js
```

Edit `src/config/firebase.js` and replace the placeholder values with your actual Firebase configuration:
```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.firebasestorage.app",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};
```

#### Create `scripts/init-firebase.js` (optional):
```bash
cp scripts/init-firebase.template.js scripts/init-firebase.js
```

Edit the file with your Firebase configuration (same values as above).

### 5. Initialize Sample Data (Optional)
If you want to populate your Firestore with sample quiz questions and articles:
```bash
npm run init-firebase
```

### 6. Update Firebase Project ID
Edit `.firebaserc` and replace the project ID with your project:
```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

## 🔒 Security Best Practices

1. **Never commit firebase.js files** - They contain sensitive API keys
2. **Use Firestore Security Rules** - The provided rules in `firestore.rules` offer basic protection
3. **Enable App Check** - For production apps, enable Firebase App Check
4. **Restrict API Keys** - In Firebase Console, restrict your API keys to specific domains

## 🏗️ Project Structure
```
src/config/
├── firebase.js              (YOUR CONFIG - not in git)
├── firebase.template.js     (template file)

scripts/
├── init-firebase.js         (YOUR SCRIPT - not in git)
├── init-firebase.template.js (template file)
```

## 🚨 If You See "No Firebase Configuration" Errors
This means you haven't set up your local Firebase configuration files yet. Follow steps 4-6 above.

## 📚 Additional Resources
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

## 🆘 Need Help?
If you encounter issues:
1. Check that your Firebase project has Authentication and Firestore enabled
2. Verify your configuration values are correct
3. Check the browser console for specific error messages
4. Ensure your Firestore security rules allow the operations you're trying to perform
