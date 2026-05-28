import { create } from 'zustand';
import type { GuaranteeContext, GuaranteeEvent } from '../types/guarantee.types';
import { postTransition } from '../api/guarantee.api';

export interface GuaranteeState {
  currentState: string;
  context: GuaranteeContext;
  isLoading: boolean;
  history: string[];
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

export interface GuaranteeStore extends GuaranteeState {
  setLoading: (isLoading: boolean) => void;
  stateChanged: (payload: { state: string; context: GuaranteeContext }) => void;
  resetGuarantee: () => void;
  sendTransition: (event: GuaranteeEvent) => Promise<void>;
}

export const useGuaranteeStore = create<GuaranteeStore>((set, get) => ({
  ...initialState,
  setLoading: (isLoading) => set({ isLoading }),
  stateChanged: (payload) => set((state) => {
    const nextHistory = [...state.history];
    if (nextHistory[nextHistory.length - 1] !== payload.state) {
      nextHistory.push(payload.state);
    }
    return {
      currentState: payload.state,
      context: payload.context,
      history: nextHistory,
    };
  }),
  resetGuarantee: () => {
    sessionStorage.removeItem('finaer:guarantee');
    set(initialState);
  },
  sendTransition: async (event) => {
    const { currentState, context, setLoading } = get();
    setLoading(true);
    try {
      await postTransition({
        guaranteeId: context.guaranteeId,
        event,
        currentState,
      });
    } finally {
      setLoading(false);
    }
  },
}));
