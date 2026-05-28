export interface GuaranteeContext {
  guaranteeId: string;
  inquilinoId: string;
  propiedad: string;
  alquiler: number;
  documentos: string[];
  evaluaciones: string[];
  intentosFallidos: number;
  fechaCreacion: string | null;
  fechaAprobacion: string | null;
  montoFianza: number | null;
  observaciones: string;
}

export type GuaranteeEvent =
  | { type: 'INICIAR_CARGA' }
  | { type: 'SOLICITAR_DOCUMENTOS' }
  | { type: 'DOCUMENTOS_COMPLETOS' }
  | { type: 'APROBAR_PRELIMINAR' }
  | { type: 'REFUERZO_PRESENTADO' }
  | { type: 'APROBAR_FINAL' }
  | { type: 'GENERAR_FIANZA'; montoFianza: number }
  | { type: 'FIANZA_FIRMADA' }
  | { type: 'FINALIZAR' }
  | { type: 'CANCELAR'; razon?: string }
  | { type: 'EJECUTAR' }
  | { type: 'COBRO_COMPLETO' }
  | { type: 'COBRO_PARCIAL' }
  | { type: 'RECHAZAR'; razon?: string };

export interface StateMeta {
  label: string;
  description: string;
  color: string;
  textColor?: string;
}

export const MAIN_FLOW_STATES = [
  'nueva',
  'incompleta',
  'enAnalisis',
  'refuerzo',
  'aprobada',
  'pendienteFirma',
  'contratoFirmado',
  'finalizada',
] as const;

export type MainFlowState = (typeof MAIN_FLOW_STATES)[number];

export interface TransitionDef {
  event: string;
  target: string;
  label: string;
}
