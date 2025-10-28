import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    // In a real app, you'd have API calls and error handling here
    if (username === 'admin' && password === 'password') {
      setUser({ username, role: 'admin' });
    } else if (username === 'user' && password === 'password') {
      setUser({ username, role: 'user' });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
