import React from 'react';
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
    <div>
      <div data-testid="user">{auth.user ? 'logged-in' : 'logged-out'}</div>
      <div data-testid="loading">{auth.loading ? 'loading' : 'not-loading'}</div>
    </div>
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
        <div>
          <button data-testid="signup-btn" onPress={() => signup('test@test.com', 'password')}>
            Sign Up
          </button>
        </div>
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
        <div>
          <button data-testid="login-btn" onPress={() => login('test@test.com', 'password')}>
            Login
          </button>
        </div>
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
        <div>
          <button data-testid="logout-btn" onPress={() => logout()}>
            Logout
          </button>
        </div>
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
