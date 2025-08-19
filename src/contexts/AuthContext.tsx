// src/contexts/AuthContext.tsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface User {
  email: string;
  name: string;
  isAdmin?: boolean; // Add this line
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, remember?: boolean) => Promise<{
    success: boolean;
    message?: string;
    user?: User;
  }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on initial render
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = useCallback(async (email: string, password: string, remember = false) => {
    return new Promise<{ success: boolean; message?: string; user?: User }>((resolve) => {
      setTimeout(() => {
        // Validation
        if (!email || !password) {
          resolve({ success: false, message: 'Email and password are required' });
          return;
        }

        // Mock users
        const mockUsers = [
          { email: 'admin@aidtrack.com', password: 'Admin123!', name: 'Admin' },
          { email: 'user@aidtrack.com', password: 'User123!', name: 'User' }
        ];

        const foundUser = mockUsers.find(u => 
          u.email === email && u.password === password
        );

        if (foundUser) {
          const userData = { email: foundUser.email, name: foundUser.name, isAdmin: foundUser.isAdmin};
          setUser(userData);
          if (remember) {
            localStorage.setItem('user', JSON.stringify(userData));
          }
          resolve({ success: true, user: userData });
        } else {
          resolve({ success: false, message: 'Invalid email or password' });
        }
      }, 500);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};