import React, { createContext, useState, useEffect, useContext } from 'react';
import * as authService from '../services/authService';
import * as userService from '../services/userService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('minesafeToken') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          const profile = await userService.getProfile();
          setUser(profile);
        } catch (error) {
          console.error("Failed to load profile:", error);
          logout();
        }
      }
      setLoading(false);
    };
    initializeAuth();
  }, [token]);

  const login = async (username, password) => {
    const data = await authService.login(username, password);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('minesafeToken', data.token);
    localStorage.setItem('minesafeUser', JSON.stringify(data.user));
    return data.user;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('minesafeToken');
    localStorage.removeItem('minesafeUser');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, role: user?.roleName?.replace("ROLE_", "") || null }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
