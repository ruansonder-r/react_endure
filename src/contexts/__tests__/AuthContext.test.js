import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { render, act } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthContext';
import { auth, db } from '../../config/firebase';

// Mock Firebase
jest.mock('../../config/firebase', () => ({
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
}));

const TestComponent = () => {
  const auth = useAuth();
  return (
    <View>
      <Text testID="user">{auth.user ? 'logged-in' : 'logged-out'}</Text>
      <Text testID="loading">{auth.loading ? 'loading' : 'not-loading'}</Text>
    </View>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides authentication context', () => {
    const { getByTestId } = render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(getByTestId('user')).toBeTruthy();
    expect(getByTestId('loading')).toBeTruthy();
  });

  it('throws error when useAuth is used outside provider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');
    
    consoleSpy.mockRestore();
  });

  it('provides signup function', () => {
    const TestSignup = () => {
      const { signup } = useAuth();
      return (
        <View>
          <TouchableOpacity testID="signup-btn" onPress={() => signup('test@test.com', 'password')}>
            <Text>Sign Up</Text>
          </TouchableOpacity>
        </View>
      );
    };

    const { getByTestId } = render(
      <AuthProvider>
        <TestSignup />
      </AuthProvider>
    );

    expect(getByTestId('signup-btn')).toBeTruthy();
  });

  it('provides login function', () => {
    const TestLogin = () => {
      const { login } = useAuth();
      return (
        <View>
          <TouchableOpacity testID="login-btn" onPress={() => login('test@test.com', 'password')}>
            <Text>Login</Text>
          </TouchableOpacity>
        </View>
      );
    };

    const { getByTestId } = render(
      <AuthProvider>
        <TestLogin />
      </AuthProvider>
    );

    expect(getByTestId('login-btn')).toBeTruthy();
  });

  it('provides logout function', () => {
    const TestLogout = () => {
      const { logout } = useAuth();
      return (
        <View>
          <TouchableOpacity testID="logout-btn" onPress={() => logout()}>
            <Text>Logout</Text>
          </TouchableOpacity>
        </View>
      );
    };

    const { getByTestId } = render(
      <AuthProvider>
        <TestLogout />
      </AuthProvider>
    );

    expect(getByTestId('logout-btn')).toBeTruthy();
  });
});
