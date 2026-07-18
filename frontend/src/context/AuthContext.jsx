/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext) || {};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [authError, setAuthError] = useState(null);

  const API_URL = 'http://localhost:5001/api/auth';

  useEffect(() => {
    const stored = localStorage.getItem('swiggy_user') || localStorage.getItem('foodexpress_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        axios.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`;
      } catch (e) {
        localStorage.removeItem('swiggy_user');
        localStorage.removeItem('foodexpress_user');
      }
    }
    setLoading(false);
  }, []);

  const authenticate = async (endpoint, data) => {
    setAuthError(null);
    try {
      const res = await axios.post(`${API_URL}/${endpoint}`, data);
      setUser(res.data);
      localStorage.setItem('swiggy_user', JSON.stringify(res.data));
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      setIsAuthModalOpen(false);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Authentication failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  const login = (email, password) => authenticate('login', { email, password });
  const register = (name, email, password, phone) => authenticate('register', { name, email, password, phone });

  const logout = () => {
    setUser(null);
    localStorage.removeItem('swiggy_user');
    localStorage.removeItem('foodexpress_user');
    delete axios.defaults.headers.common['Authorization'];
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthError(null);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user, loading, login, register, logout, isAuthModalOpen, authMode, setAuthMode,
        openAuthModal, closeAuthModal, authError, setAuthError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
