import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error loading user:', error);
      }
    }
    setLoading(false);
  }, []);

  const register = (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');

    if (users[email]) {
      return { success: false, error: 'Email already registered' };
    }

    users[email] = {
      email,
      password,
      name,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('users', JSON.stringify(users));
    const newUser = { email, name };
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    const userData = users[email];

    if (!userData || userData.password !== password) {
      return { success: false, error: 'Invalid email or password' };
    }

    const currentUser = { email, name: userData.name };
    setUser(currentUser);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
