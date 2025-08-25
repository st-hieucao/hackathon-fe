import { ApiClient } from '@/lib/api';
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  AuthUser,
  RefreshTokenResponse,
} from '@/lib/types/auth';
import type { ApiResponse } from '@/lib/types/api';

// Token storage utilities
const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_KEY = 'auth_user';

export const tokenStorage = {
  setToken: (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
    }
  },

  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  },

  setRefreshToken: (refreshToken: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
  },

  getRefreshToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    }
    return null;
  },

  setUser: (user: AuthUser) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  },

  getUser: (): AuthUser | null => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem(USER_KEY);
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch {
          return null;
        }
      }
    }
    return null;
  },

  clearAll: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  },
};

// Authentication API functions
export const authApi = {
  // Login user
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await ApiClient.post<ApiResponse<AuthResponse>, LoginRequest>(
        '/auth/login',
        credentials,
      );
      
      const authData = response.data;
      
      // Store tokens and user data
      tokenStorage.setToken(authData.token);
      tokenStorage.setRefreshToken(authData.refreshToken);
      tokenStorage.setUser(authData.user);
      
      return authData;
    } catch (error) {
      throw error;
    }
  },

  // Register new user
  register: async (userData: RegisterRequest): Promise<void> => {
    try {
      await ApiClient.post<ApiResponse<void>, RegisterRequest>('/auth/register', userData);
    } catch (error) {
      throw error;
    }
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      await ApiClient.post<ApiResponse<void>>('/auth/logout');
    } catch {
      // Continue with local logout even if API call fails
      console.warn('Logout API call failed, proceeding with local logout');
    } finally {
      // Always clear local storage
      tokenStorage.clearAll();
    }
  },

  // Get current user information
  getMe: async (): Promise<AuthUser> => {
    try {
      const response = await ApiClient.get<ApiResponse<AuthUser>>('/auth/me');
      const user = response.data;
      
      // Update stored user data
      tokenStorage.setUser(user);
      
      return user;
    } catch (error) {
      throw error;
    }
  },

  // Refresh access token
  refreshToken: async (): Promise<string> => {
    try {
      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await ApiClient.post<ApiResponse<RefreshTokenResponse>>(
        '/auth/refresh',
        { refreshToken },
      );
      
      const { token, refreshToken: newRefreshToken } = response.data;
      
      // Update stored tokens
      tokenStorage.setToken(token);
      tokenStorage.setRefreshToken(newRefreshToken);
      
      return token;
    } catch (error) {
      // If refresh fails, clear all auth data
      tokenStorage.clearAll();
      throw error;
    }
  },
};

// Helper functions for auth state
export const authHelpers = {
  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!tokenStorage.getToken() && !!tokenStorage.getUser();
  },

  // Get current user
  getCurrentUser: (): AuthUser | null => {
    return tokenStorage.getUser();
  },

  // Get current token
  getCurrentToken: (): string | null => {
    return tokenStorage.getToken();
  },

  // Check if user should be redirected to login
  requireAuth: (): boolean => {
    if (!authHelpers.isAuthenticated()) {
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
      return false;
    }
    return true;
  },
};
