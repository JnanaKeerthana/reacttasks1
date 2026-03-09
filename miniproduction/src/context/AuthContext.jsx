import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for dummy auth token on load
    const token = localStorage.getItem('dummy_auth_token');
    const storedUser = localStorage.getItem('dummy_user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username && password) { // Accept any non-empty credentials for simplicity
          const dummyUser = { id: 1, username, role: 'admin' };
          setUser(dummyUser);
          localStorage.setItem('dummy_auth_token', '1234567890abcdef');
          localStorage.setItem('dummy_user', JSON.stringify(dummyUser));
          resolve(dummyUser);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dummy_auth_token');
    localStorage.removeItem('dummy_user');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
