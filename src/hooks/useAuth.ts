import { useState, useEffect, useContext, createContext } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
import api from '@/lib/api';
import { User } from '@/types';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Initialize auth state
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const token = Cookies.get('auth_token');
      const savedUser = Cookies.get('user');

      if (token && savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);

          // Verify token is still valid
          await api.getCurrentUser();
        } catch (error) {
          console.error('Failed to verify token:', error);
          clearAuth();
        }
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearAuth = () => {
    setUser(null);
    Cookies.remove('auth_token');
    Cookies.remove('user');
  };

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      
      const response = await api.login({ email, password });

      // Backend returns { user, token, message } directly
      if (response.success && response.data?.token && response.data?.user) {
        // Store auth data
        Cookies.set('auth_token', response.data.token, {
          expires: 7, // 7 days
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        Cookies.set('user', JSON.stringify(response.data.user), {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        setUser(response.data.user);
        toast.success(response.message || 'Login successful!');

        // Redirect to dashboard
        router.push('/dashboard');
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.error || error.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: any) => {
    try {
      setLoading(true);
      
      const response = await api.register(userData);

      // Backend returns { user, token, message } directly for registration too
      if (response.success && response.data?.token && response.data?.user) {
        toast.success(response.message || 'Registration successful!');
        
        // Auto-login the user after successful registration
        // Store auth data
        Cookies.set('auth_token', response.data.token, {
          expires: 7, // 7 days
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        Cookies.set('user', JSON.stringify(response.data.user), {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        setUser(response.data.user);
        
        // Redirect to dashboard after successful registration
        router.push('/dashboard');
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      toast.error(error.error || error.message || 'Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAuth();
    toast.success('Logged out successfully');
    router.push('/auth/login');
  };

  const refreshAuth = async () => {
    try {
      const response = await api.getCurrentUser();
      
      // Backend returns { success: true, data: { user } } for getCurrentUser
      if (response.success && response.data?.user) {
        setUser(response.data.user);
        Cookies.set('user', JSON.stringify(response.data.user), {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });
      }
    } catch (error) {
      console.error('Failed to refresh auth:', error);
      clearAuth();
    }
  };

  // Create context value outside of JSX
  const contextValue: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    refreshAuth,
    setUser,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useRequireAuth() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  return { user, loading };
}
