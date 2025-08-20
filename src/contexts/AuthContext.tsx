import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  firebaseUser: FirebaseUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  async function login(email: string, password: string) {
    try {
      // Mock authentication for development
      if (email === 'admin@hospital.com' && password === 'password123') {
        const mockUser: User = {
          id: 'mock-user-1',
          email: email,
          name: 'Admin User',
          role: 'admin',
          companyId: 'company-1',
          createdAt: new Date()
        };
        setCurrentUser(mockUser);
        return;
      }

      // Real Firebase authentication
      const result = await signInWithEmailAndPassword(auth, email, password);
      // In a real app, you'd fetch user data from Firestore here
      const mockUser: User = {
        id: result.user.uid,
        email: result.user.email || '',
        name: 'John Doe', // This would come from Firestore
        role: 'staff',
        companyId: 'company-1',
        createdAt: new Date()
      };
      setCurrentUser(mockUser);
    } catch (error) {
      throw error;
    }
  }

  async function logout() {
    try {
      await signOut(auth);
      setCurrentUser(null);
    } catch (error) {
      throw error;
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        // Fetch user data from Firestore here
        const mockUser: User = {
          id: user.uid,
          email: user.email || '',
          name: 'John Doe',
          role: 'staff',
          companyId: 'company-1',
          createdAt: new Date()
        };
        setCurrentUser(mockUser);
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    firebaseUser,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
