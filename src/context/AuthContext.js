import { createContext, useContext, useState, useEffect } from 'react';
import { getGoogleAuthUrl, getAccessTokenFromUrl } from '../utils/googleAuth';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);

  useEffect(() => {
    const token = getAccessTokenFromUrl();
    if (token) setAccessToken(token);
  }, []);

  const googleSignIn = () => {
    window.location.href = getGoogleAuthUrl();
  };

  const logout = () => {
    setAccessToken(null);
    window.location.hash = '';
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ accessToken, googleSignIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
