import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { GuaranteeContext, GuaranteeEvent } from '../types/guarantee.types';
import { postTransition } from '../api/guarantee.api';

export interface GuaranteeState {
  currentState: string;
  context: GuaranteeContext;
  isLoading: boolean;
  history: string[];
}

interface ThunkApi {
  state: { guarantee: GuaranteeState };
}

const initialContext: GuaranteeContext = {
  guaranteeId: 'GAR-001',
  inquilinoId: 'INQ-001',
  propiedad: 'Dpto. Calle 123 CABA',
  alquiler: 15000,
  documentos: [],
  evaluaciones: [],
  intentosFallidos: 0,
  fechaCreacion: null,
  fechaAprobacion: null,
  montoFianza: null,
  observaciones: '',
};

const initialState: GuaranteeState = {
  currentState: 'nueva',
  context: initialContext,
  isLoading: false,
  history: ['nueva'],
};

export const sendTransitionThunk = createAsyncThunk<
  void,
  GuaranteeEvent,
  ThunkApi
>('guarantee/sendTransition', async (event, { getState, dispatch }) => {
  const state = getState().guarantee;
  dispatch(guaranteeSlice.actions.setLoading(true));

  await postTransition({
    guaranteeId: state.context.guaranteeId,
    event,
    currentState: state.currentState,
  });

  dispatch(guaranteeSlice.actions.setLoading(false));
});

const guaranteeSlice = createSlice({
  name: 'guarantee',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    stateChanged(state, action: PayloadAction<{ state: string; context: GuaranteeContext }>) {
      state.currentState = action.payload.state;
      state.context = action.payload.context;
      if (state.history[state.history.length - 1] !== action.payload.state) {
        state.history.push(action.payload.state);
      }
    },
    resetGuarantee() {
      sessionStorage.removeItem('finaer:guarantee');
      return initialState;
    },
  },
});

export const { setLoading, stateChanged, resetGuarantee } =
  guaranteeSlice.actions;
export const guaranteeReducer = guaranteeSlice.reducer;
