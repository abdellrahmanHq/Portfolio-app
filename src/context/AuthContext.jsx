import React, { createContext, useState } from 'react';

export const AuthContext = createContext({});

// Fix: Make sure { children } has curly braces here as well!
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    if (email.trim() && password.trim()) {
      setUser({ 
        email: email.toLowerCase(), 
        name: 'Abdellrahman' 
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};