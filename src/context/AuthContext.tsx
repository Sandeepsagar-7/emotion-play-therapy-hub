
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Therapist, Child } from '../types';
import { toast } from 'sonner';

interface AuthContextType {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, password: string, role: 'therapist' | 'child') => Promise<void>;
  register: (data: Partial<Therapist | Child>, role: 'therapist' | 'child') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  addChild: (childData: Partial<Child>) => Promise<void>;
  getChildren: () => Child[];
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isLoading: true,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  isAuthenticated: false,
  addChild: async () => {},
  getChildren: () => []
});

export const useAuth = () => useContext(AuthContext);

// User storage interface
interface UserStorage {
  therapists: Therapist[];
  children: Child[];
}

// Initialize local storage
const initializeStorage = (): UserStorage => {
  const existingData = localStorage.getItem('therapy-app-users');
  
  if (existingData) {
    try {
      return JSON.parse(existingData);
    } catch (error) {
      console.error('Error parsing stored users data', error);
    }
  }
  
  // Default empty storage
  const defaultStorage: UserStorage = {
    therapists: [],
    children: []
  };
  
  localStorage.setItem('therapy-app-users', JSON.stringify(defaultStorage));
  return defaultStorage;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [userStorage, setUserStorage] = useState<UserStorage>(initializeStorage());

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('therapy-current-user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user data', error);
        localStorage.removeItem('therapy-current-user');
      }
    }
    setIsLoading(false);
  }, []);

  // Save user storage on changes
  useEffect(() => {
    localStorage.setItem('therapy-app-users', JSON.stringify(userStorage));
  }, [userStorage]);

  const getChildren = (): Child[] => {
    if (!currentUser) return [];
    
    if (currentUser.role === 'therapist') {
      const therapist = userStorage.therapists.find(t => t.id === currentUser.id);
      return therapist?.children || [];
    }
    
    return [];
  };

  const login = async (email: string, password: string, role: 'therapist' | 'child') => {
    setIsLoading(true);
    
    try {
      let user = null;
      
      if (role === 'therapist') {
        user = userStorage.therapists.find(t => 
          t.email.toLowerCase() === email.toLowerCase() && t.password === password
        );
      } else {
        // For children, use name/username as identifier
        user = userStorage.children.find(c => 
          c.name.toLowerCase() === email.toLowerCase() && c.password === password
        );
      }
      
      if (!user) {
        throw new Error('Invalid credentials');
      }
      
      setCurrentUser(user);
      localStorage.setItem('therapy-current-user', JSON.stringify(user));
      toast.success('Login successful!');
    } catch (error) {
      console.error('Login error', error);
      toast.error(error instanceof Error ? error.message : 'Login failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: Partial<Therapist | Child>, role: 'therapist' | 'child') => {
    setIsLoading(true);
    
    try {
      const newStorage = { ...userStorage };
      
      if (role === 'therapist') {
        // Check if email already exists
        const emailExists = newStorage.therapists.some(
          t => t.email.toLowerCase() === (data as Partial<Therapist>).email?.toLowerCase()
        );
        
        if (emailExists) {
          throw new Error('Email already in use');
        }
        
        const newTherapist: Therapist = {
          id: `t${Date.now()}`,
          name: data.name || 'New Therapist',
          role: 'therapist',
          email: (data as Partial<Therapist>).email || '',
          password: (data as Partial<Therapist>).password || '',
          avatarUrl: `https://api.dicebear.com/7.x/personas/svg?seed=t${Date.now()}`,
          children: []
        };
        
        newStorage.therapists.push(newTherapist);
        setCurrentUser(newTherapist);
        localStorage.setItem('therapy-current-user', JSON.stringify(newTherapist));
      } else {
        if (!data.name) throw new Error('Name is required');
        
        // Check if child name exists
        const nameExists = newStorage.children.some(
          c => c.name.toLowerCase() === data.name?.toLowerCase()
        );
        
        if (nameExists) {
          throw new Error('Child name already exists');
        }
        
        // For child accounts, we need a therapist ID
        const therapistId = (data as Partial<Child>).therapistId;
        if (!therapistId) {
          throw new Error('Therapist ID is required');
        }
        
        const newChild: Child = {
          id: `c${Date.now()}`,
          name: data.name,
          role: 'child',
          age: (data as Partial<Child>).age || 5,
          therapistId: therapistId,
          password: (data as Partial<Child>).password || '',
          avatarUrl: `https://api.dicebear.com/7.x/personas/svg?seed=c${Date.now()}`
        };
        
        // Add to children list
        newStorage.children.push(newChild);
        
        // Also add to therapist's children
        const therapistIndex = newStorage.therapists.findIndex(t => t.id === therapistId);
        if (therapistIndex >= 0) {
          if (!newStorage.therapists[therapistIndex].children) {
            newStorage.therapists[therapistIndex].children = [];
          }
          newStorage.therapists[therapistIndex].children?.push(newChild);
        }
      }
      
      setUserStorage(newStorage);
      localStorage.setItem('therapy-app-users', JSON.stringify(newStorage));
      
      toast.success('Registration successful!');
    } catch (error) {
      console.error('Registration error', error);
      toast.error(error instanceof Error ? error.message : 'Registration failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addChild = async (childData: Partial<Child>): Promise<void> => {
    setIsLoading(true);
    
    try {
      if (!currentUser || currentUser.role !== 'therapist') {
        throw new Error('Only therapists can add children');
      }
      
      if (!childData.name || !childData.password) {
        throw new Error('Child name and password are required');
      }
      
      const newStorage = { ...userStorage };
      
      // Check if child name exists
      const nameExists = newStorage.children.some(
        c => c.name.toLowerCase() === childData.name?.toLowerCase()
      );
      
      if (nameExists) {
        throw new Error('Child name already exists');
      }
      
      const newChild: Child = {
        id: `c${Date.now()}`,
        name: childData.name,
        role: 'child',
        age: childData.age || 5,
        therapistId: currentUser.id,
        password: childData.password,
        avatarUrl: `https://api.dicebear.com/7.x/personas/svg?seed=c${Date.now()}`
      };
      
      // Add to children list
      newStorage.children.push(newChild);
      
      // Add to therapist's children list
      const therapistIndex = newStorage.therapists.findIndex(t => t.id === currentUser.id);
      if (therapistIndex >= 0) {
        if (!newStorage.therapists[therapistIndex].children) {
          newStorage.therapists[therapistIndex].children = [];
        }
        newStorage.therapists[therapistIndex].children?.push(newChild);
      }
      
      // Update the current user if it's the therapist
      if (currentUser.role === 'therapist') {
        const updatedUser = { ...currentUser } as Therapist;
        if (!updatedUser.children) {
          updatedUser.children = [];
        }
        updatedUser.children.push(newChild);
        setCurrentUser(updatedUser);
        localStorage.setItem('therapy-current-user', JSON.stringify(updatedUser));
      }
      
      setUserStorage(newStorage);
      localStorage.setItem('therapy-app-users', JSON.stringify(newStorage));
      
      toast.success(`Child ${newChild.name} added successfully!`);
    } catch (error) {
      console.error('Error adding child', error);
      toast.error(error instanceof Error ? error.message : 'Failed to add child');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('therapy-current-user');
  };

  return (
    <AuthContext.Provider 
      value={{ 
        currentUser, 
        isLoading, 
        login, 
        register,
        logout,
        isAuthenticated: !!currentUser,
        addChild,
        getChildren
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
