import type { ApiResponse } from '../types/api.types';
import type { GuaranteeEvent, GuaranteeContext } from '../types/guarantee.types';
import { apiRequest } from './http';

export interface TransitionPayload {
  guaranteeId: string;
  event: GuaranteeEvent;
  currentState: string;
}

export async function postTransition(
  payload: TransitionPayload
): Promise<ApiResponse<{ accepted: boolean; newState: string; context: GuaranteeContext }>> {
  return apiRequest(async () => {
    return {
      accepted: true,
      newState: payload.event.type,
      context: {} as GuaranteeContext,
    };
  });
}

export async function getGuaranteeById(
  id: string
): Promise<ApiResponse<GuaranteeContext>> {
  return apiRequest(async () => {
    return {
      guaranteeId: id,
      inquilinoId: 'INQ-001',
      propiedad: 'Dpto. Calle 123 CABA',
      alquiler: 15000,
      documentos: ['DOC-001', 'DOC-002'],
      evaluaciones: ['EVAL-001'],
      intentosFallidos: 0,
      fechaCreacion: new Date().toISOString(),
      fechaAprobacion: null,
      montoFianza: null,
      observaciones: 'Garantía recuperada desde el servidor.',
    };
  });
}
