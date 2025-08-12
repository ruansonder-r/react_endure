# 🔒 Security Guidelines

## 🚨 Critical Security Information

This repository has been cleaned of sensitive information before being uploaded to GitHub. The following files contain secrets and are **EXCLUDED** from version control:

### Excluded Files (Contains Secrets)
- `src/config/firebase.js` - Contains Firebase API keys and configuration
- `scripts/init-firebase.js` - Contains Firebase configuration for data initialization
- `.env` - Environment variables (if you create one)
- `.expo/` - Expo development files with local data

### Template Files (Safe to Commit)
- `src/config/firebase.template.js` - Template with placeholder values
- `scripts/init-firebase.template.js` - Template with placeholder values
- `.env.example` - Example environment variables

## 🔐 What You Need to Do

### 1. Set Up Your Own Firebase Project
- **DO NOT** use the original Firebase project
- Create your own Firebase project at [Firebase Console](https://console.firebase.google.com/)
- Get your own API keys and configuration

### 2. Create Local Configuration Files
```bash
# Copy templates and add your values
cp src/config/firebase.template.js src/config/firebase.js
cp scripts/init-firebase.template.js scripts/init-firebase.js

# Edit these files with YOUR Firebase configuration
```

### 3. Configure Security Rules
The repository includes Firestore security rules in `firestore.rules`. Deploy these to your Firebase project:
```bash
firebase deploy --only firestore:rules
```

## ⚠️ Security Best Practices

### For Developers
1. **Never commit API keys** - They're in .gitignore for a reason
2. **Use your own Firebase project** - Don't share projects unless you're on the same team
3. **Enable Firestore security rules** - The provided rules offer basic protection
4. **Restrict API keys** - In Firebase Console, restrict keys to your domains
5. **Enable App Check** - For production apps, enable Firebase App Check

### For Production
1. **Environment-specific configs** - Use different Firebase projects for dev/staging/prod
2. **Enable audit logging** - Monitor Firebase usage and access
3. **Regular security reviews** - Review Firestore rules and user permissions
4. **Monitor for suspicious activity** - Set up alerts for unusual API usage

## 🛠️ Development Environment Security

### Firestore Rules
The provided `firestore.rules` include:
- Authentication requirements for most operations
- Admin-only access for critical data
- Read/write restrictions based on user ownership

### Authentication
- Uses Firebase Auth with email/password
- Admin users have elevated permissions
- User roles are stored in Firestore user documents

## 🚫 What NOT to Do

1. **DON'T** commit firebase.js files with real API keys
2. **DON'T** share Firebase project credentials in chat/email
3. **DON'T** use production Firebase projects for development
4. **DON'T** disable Firestore security rules (even temporarily)
5. **DON'T** hardcode API keys in component files

## 🆘 If You Accidentally Commit Secrets

If you accidentally commit sensitive information:

1. **Immediately rotate the compromised keys**:
   - Go to Firebase Console > Project Settings
   - Generate new API keys
   - Update your local configuration

2. **Remove the secrets from git history**:
   ```bash
   # Remove file from git history (careful!)
   git filter-branch --force --index-filter \
     'git rm --cached --ignore-unmatch path/to/sensitive/file' \
     --prune-empty --tag-name-filter cat -- --all
   ```

3. **Force push the cleaned history**:
   ```bash
   git push --force --all
   ```

⚠️ **WARNING**: This rewrites git history and affects all contributors.

## 📞 Security Contacts

If you discover a security vulnerability:
1. **DO NOT** create a public issue
2. Contact the development team privately
3. Provide details about the vulnerability
4. Wait for acknowledgment before public disclosure

## 📚 Additional Resources

- [Firebase Security Documentation](https://firebase.google.com/docs/security)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [React Native Security Best Practices](https://reactnative.dev/docs/security)
- [OWASP Mobile Security](https://owasp.org/www-project-mobile-security-testing-guide/)
