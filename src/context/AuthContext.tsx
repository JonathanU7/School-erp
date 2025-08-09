import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (userData: any) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth token on mount
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Mock authentication - replace with actual API call
      const mockUsers = [
        {
          id: '1',
          email: 'admin@ftctungbo.edu',
          firstName: 'Admin',
          lastName: 'User',
          role: 'admin' as const,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          email: 'teacher@ftctungbo.edu',
          firstName: 'John',
          lastName: 'Teacher',
          role: 'teacher' as const,
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          email: 'parent@ftctungbo.edu',
          firstName: 'Jane',
          lastName: 'Parent',
          role: 'parent' as const,
          createdAt: new Date().toISOString(),
        },
        {
          id: '4',
          email: 'student@ftctungbo.edu',
          firstName: 'Alice',
          lastName: 'Student',
          role: 'student' as const,
          createdAt: new Date().toISOString(),
        },
      ];

      const foundUser = mockUsers.find(u => u.email === email);
      
      if (foundUser && password === 'password123') {
        const token = 'mock-jwt-token';
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(foundUser));
        setUser(foundUser);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  const signup = async (userData: any): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Mock signup - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};