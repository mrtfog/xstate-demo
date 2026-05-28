import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { User, LoginCredentials, AuthState } from '../../types/auth.types';
import { signIn as signInApi, signOut as signOutApi } from '../../api/auth.api';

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

const initialState: AuthState = loadAuthFromSession();

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials) => {
    const response = await signInApi(credentials);
    return response.data;
  }
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await signOutApi();
  return;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
      })
      .addCase(loginThunk.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        sessionStorage.removeItem(SESSION_KEY);
      });
  },
});

export const authReducer = authSlice.reducer;
