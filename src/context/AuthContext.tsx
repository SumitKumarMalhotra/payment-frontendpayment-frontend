import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react'; // Fixes the type-only import error
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js'; // Fixes ts(2835): NodeNext requires the .js extension here!

// 1. Define the shape of the Context's value
interface AuthContextType {
  user: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

// 2. Initialize the context with undefined (safer than casting an empty object)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Type the props for the AuthProvider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Read from localStorage so page refresh keeps user logged in
  const [user, setUser] = useState<string | null>(localStorage.getItem('username') || null);
  const navigate = useNavigate();

  const login = async (username: string, password: string): Promise<void> => {
    // Note: If you have an Axios response interface, you can type 'res' 
    // e.g., const res: AxiosResponse<{ token: string; username: string }> = ...
    const res = await api.post('/auth/login', { username, password });
    
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('username', res.data.username);
    setUser(res.data.username);
    navigate('/cart');
  };

  const logout = (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 4. Update the custom hook to throw a clear error if used outside its Provider
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};