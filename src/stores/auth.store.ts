import { create } from 'zustand';
import type { LoginCredentials, AuthState } from '../types/auth.types';
import { signIn as signInApi, signOut as signOutApi } from '../api/auth.api';

const SESSION_KEY = 'finaer:auth';

function loadAuthFromSession(): AuthState {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as AuthState;
      return { ...parsed, isLoading: false };
    }
  } catch {
    // ignore
  }
  return {
    user: null,
    isAuthenticated: false,
    isLoading: false,
  };
}

export interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  ...loadAuthFromSession(),
  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const response = await signInApi(credentials);
      const user = response.data;
      const nextState = { user, isAuthenticated: true, isLoading: false };
      set(nextState);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextState));
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  logout: async () => {
    set({ isLoading: true });
    try {
      await signOutApi();
      const nextState = { user: null, isAuthenticated: false, isLoading: false };
      set(nextState);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
}));
