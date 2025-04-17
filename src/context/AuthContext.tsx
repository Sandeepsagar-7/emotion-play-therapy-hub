
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Therapist, Child } from '../types';

interface AuthContextType {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, password: string, role: 'therapist' | 'child') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isLoading: true,
  login: async () => {},
  logout: () => {},
  isAuthenticated: false
});

export const useAuth = () => useContext(AuthContext);

// Mock users for demonstration
const MOCK_USERS = {
  therapists: [
    {
      id: 't1',
      name: 'Dr. Smith',
      role: 'therapist' as const,
      email: 'therapist@example.com',
      avatarUrl: 'https://api.dicebear.com/7.x/personas/svg?seed=t1',
      children: [
        {
          id: 'c1',
          name: 'Alex',
          role: 'child' as const,
          age: 8,
          therapistId: 't1',
          avatarUrl: 'https://api.dicebear.com/7.x/personas/svg?seed=c1'
        },
        {
          id: 'c2',
          name: 'Jamie',
          role: 'child' as const,
          age: 10,
          therapistId: 't1',
          avatarUrl: 'https://api.dicebear.com/7.x/personas/svg?seed=c2'
        }
      ]
    }
  ],
  children: [
    {
      id: 'c1',
      name: 'Alex',
      role: 'child' as const,
      age: 8,
      therapistId: 't1',
      avatarUrl: 'https://api.dicebear.com/7.x/personas/svg?seed=c1'
    },
    {
      id: 'c2',
      name: 'Jamie',
      role: 'child' as const,
      age: 10,
      therapistId: 't1',
      avatarUrl: 'https://api.dicebear.com/7.x/personas/svg?seed=c2'
    }
  ]
};

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('therapy-user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user data', error);
        localStorage.removeItem('therapy-user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: 'therapist' | 'child') => {
    setIsLoading(true);
    
    // In a real app, this would be an API call
    // For demo purposes, we'll use mock data
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let user = null;
      
      if (role === 'therapist') {
        // Simple mock validation for therapist
        if (email === 'therapist@example.com' && password === 'password') {
          user = MOCK_USERS.therapists[0];
        }
      } else {
        // For children, we'll just use the name as password for simplicity
        const child = MOCK_USERS.children.find(c => 
          c.name.toLowerCase() === email.toLowerCase() && 
          c.name.toLowerCase() === password.toLowerCase()
        );
        if (child) {
          user = child;
        }
      }
      
      if (!user) {
        throw new Error('Invalid credentials');
      }
      
      setCurrentUser(user);
      localStorage.setItem('therapy-user', JSON.stringify(user));
    } catch (error) {
      console.error('Login error', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('therapy-user');
  };

  return (
    <AuthContext.Provider 
      value={{ 
        currentUser, 
        isLoading, 
        login, 
        logout,
        isAuthenticated: !!currentUser 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
