
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Child, Therapist } from '@/types';

interface AuthContextType {
  user: User | null;
  children: Child[];
  therapists: Therapist[];
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string, role: 'therapist' | 'child') => boolean;
  addChild: (childData: Omit<Child, 'id'>) => void;
  getChildById: (childId: string) => Child | null;
  updateChildData: (childId: string, updatedData: Partial<Child>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  children: [],
  therapists: [],
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
  register: () => false,
  addChild: () => {},
  getChildById: () => null,
  updateChildData: () => {},
});

export const useAuth = () => useContext(AuthContext);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [allChildren, setAllChildren] = useState<Child[]>([]);
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Load user data from localStorage on initial render
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    
    const storedChildren = localStorage.getItem('childrenData');
    if (storedChildren) {
      setAllChildren(JSON.parse(storedChildren));
    } else {
      setAllChildren([]);
    }
    
    const storedTherapists = localStorage.getItem('therapistsData');
    if (storedTherapists) {
      setTherapists(JSON.parse(storedTherapists));
    } else {
      setTherapists([]);
    }
  }, []);
  
  const login = (username: string, password: string) => {
    // Check therapists
    const therapistUser = therapists.find(
      (t) => t.name === username && t.password === password
    );
    
    // Check children
    const childUser = allChildren.find(
      (c) => c.name === username && c.password === password
    );
    
    const authenticatedUser = therapistUser || childUser;
    
    if (authenticatedUser) {
      setUser(authenticatedUser);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
      return true;
    }
    
    return false;
  };
  
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };
  
  // Register a new user
  const register = (name: string, email: string, password: string, role: 'therapist' | 'child') => {
    // Check if username already exists
    const usernameExists = [...therapists, ...allChildren].some(u => u.name === name);
    
    if (usernameExists) {
      return false; // Username already taken
    }
    
    if (role === 'therapist') {
      const newTherapist: Therapist = {
        id: `t-${Date.now()}`,
        name,
        email,
        password,
        role: 'therapist',
      };
      
      const updatedTherapists = [...therapists, newTherapist];
      setTherapists(updatedTherapists);
      localStorage.setItem('therapistsData', JSON.stringify(updatedTherapists));
      
      // Auto login after registration
      setUser(newTherapist);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(newTherapist));
      
      return true;
    }
    
    return false;
  };
  
  // Add a child (from therapist dashboard)
  const addChild = (childData: Omit<Child, 'id'>) => {
    const newChild: Child = {
      ...childData,
      id: `c-${Date.now()}`,
      role: 'child',
      gameStats: {
        memoryMatch: {
          sessionsPlayed: 0,
          averageScore: 0,
          bestScore: 0,
          timeSpent: 0
        },
        wordBuilder: {
          sessionsPlayed: 0,
          averageScore: 0,
          bestScore: 0,
          timeSpent: 0
        },
        soundMatch: {
          sessionsPlayed: 0,
          averageScore: 0,
          bestScore: 0,
          timeSpent: 0
        },
        rhymeTime: {
          sessionsPlayed: 0,
          averageScore: 0,
          bestScore: 0,
          timeSpent: 0
        },
        wordScramble: {
          sessionsPlayed: 0,
          averageScore: 0,
          bestScore: 0,
          timeSpent: 0
        }
      }
    };
    
    // Check for duplicate child before adding
    const isDuplicate = allChildren.some(
      child => child.name === newChild.name && child.therapistId === newChild.therapistId
    );
    
    if (isDuplicate) {
      return; // Don't add duplicate child
    }
    
    const updatedChildren = [...allChildren, newChild];
    setAllChildren(updatedChildren);
    localStorage.setItem('childrenData', JSON.stringify(updatedChildren));
    
    // Update therapist's children array if needed
    if (user && user.role === 'therapist') {
      const therapistIndex = therapists.findIndex(t => t.id === user.id);
      if (therapistIndex !== -1) {
        const updatedTherapist = {
          ...therapists[therapistIndex],
          children: [...(therapists[therapistIndex].children || []), newChild]
        };
        
        const updatedTherapists = [...therapists];
        updatedTherapists[therapistIndex] = updatedTherapist;
        
        setTherapists(updatedTherapists);
        localStorage.setItem('therapistsData', JSON.stringify(updatedTherapists));
      }
    }
  };
  
  // Get child by ID
  const getChildById = (childId: string): Child | null => {
    const child = allChildren.find(c => c.id === childId);
    return child || null;
  };
  
  // Update child data
  const updateChildData = (childId: string, updatedData: Partial<Child>) => {
    const childIndex = allChildren.findIndex(c => c.id === childId);
    
    if (childIndex !== -1) {
      const updatedChild = {
        ...allChildren[childIndex],
        ...updatedData
      };
      
      const updatedChildren = [...allChildren];
      updatedChildren[childIndex] = updatedChild;
      
      setAllChildren(updatedChildren);
      localStorage.setItem('childrenData', JSON.stringify(updatedChildren));
      
      // Update therapist's children array if needed
      if (user && user.role === 'therapist') {
        const therapistIndex = therapists.findIndex(t => t.id === updatedChild.therapistId);
        
        if (therapistIndex !== -1 && therapists[therapistIndex].children) {
          const childIndexInTherapist = therapists[therapistIndex].children?.findIndex(c => c.id === childId) ?? -1;
          
          if (childIndexInTherapist !== -1) {
            const updatedTherapistChildren = [...(therapists[therapistIndex].children || [])];
            updatedTherapistChildren[childIndexInTherapist] = updatedChild;
            
            const updatedTherapist = {
              ...therapists[therapistIndex],
              children: updatedTherapistChildren
            };
            
            const updatedTherapists = [...therapists];
            updatedTherapists[therapistIndex] = updatedTherapist;
            
            setTherapists(updatedTherapists);
            localStorage.setItem('therapistsData', JSON.stringify(updatedTherapists));
          }
        }
      }
    }
  };
  
  return (
    <AuthContext.Provider
      value={{
        user,
        children: allChildren,
        therapists,
        isAuthenticated,
        login,
        logout,
        register,
        addChild,
        getChildById,
        updateChildData
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
