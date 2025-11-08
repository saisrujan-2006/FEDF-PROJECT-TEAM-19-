import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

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

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('foodwize_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, role) => {
    // Mock authentication - In production, this would call an API
    const userData = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      name: email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    localStorage.setItem('foodwize_user', JSON.stringify(userData));
    return userData;
  };

  const register = (email, password, role, additionalData) => {
    // Mock registration - In production, this would call an API
    const userData = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      name: additionalData.name || email.split('@')[0],
      ...additionalData,
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    localStorage.setItem('foodwize_user', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('foodwize_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
