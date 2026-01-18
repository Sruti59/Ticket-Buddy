import { createContext, useContext, useState, useEffect, ReactNode, FC } from 'react';
import { authAPI } from '@/lib/api';
import type { AuthUser } from '@/types/ticket';

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  register: (
    name: string,
    email: string,
    password: string,
    role?: string,
    department?: string
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      // Fetch user info
      authAPI
        .getMe()
        .then((response: any) => {
          setUser(response.user);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const register = async (
    name: string,
    email: string,
    password: string,
    role = 'user',
    department = ''
  ) => {
    try {
      const response: any = await authAPI.register({
        name,
        email,
        password,
        role,
        department,
      });
      const { token: newToken, user: newUser } = response;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
    } catch (error) {
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response: any = await authAPI.login({ email, password });
      const { token: newToken, user: newUser } = response;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        register,
        login,
        logout,
        isAuthenticated: !!user && !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
