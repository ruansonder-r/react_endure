import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../config/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  console.log('AuthProvider rendered, loading:', loading, 'user:', user?.email || 'none');

  useEffect(() => {
    console.log('Setting up auth state listener...');
    try {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        console.log('Auth state changed, user:', user?.email || 'none');
        try {
          if (user) {
            console.log('Getting user document from Firestore...');
            // Get user data from Firestore
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
              console.log('User document exists');
              setUser({ ...user, ...userDoc.data() });
            } else {
              console.log('Creating new user document');
              // Create new user document
              const newUser = {
                uid: user.uid,
                email: user.email,
                isAdmin: false,
                createdAt: new Date(),
                lastQuizTaken: null,
                currentRecommendation: null
              };
              await setDoc(doc(db, 'users', user.uid), newUser);
              setUser({ ...user, ...newUser });
            }
          } else {
            console.log('No user, setting to null');
            setUser(null);
          }
        } catch (error) {
          console.error('Error in auth state change handler:', error);
          setUser(null);
        }
        console.log('Setting loading to false');
        setLoading(false);
      });

      return unsubscribe;
    } catch (error) {
      console.error('Error setting up auth listener:', error);
      setLoading(false);
    }
  }, []);

  const signup = async (email, password) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    return user;
  };

  const login = async (email, password) => {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  };

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    user,
    signup,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
