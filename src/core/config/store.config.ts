import { configureStore } from '@reduxjs/toolkit';
import { guaranteeReducer } from '../../stores/guarantee.slice';
import { authReducer } from '../../stores/auth.slice';

export const store = configureStore({
  reducer: {
    guarantee: guaranteeReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
