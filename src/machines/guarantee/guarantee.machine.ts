import { createMachine, assign } from 'xstate';
import type { GuaranteeContext, GuaranteeEvent, TransitionDef } from '../../types/guarantee.types';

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

export const guaranteeMachine = createMachine({
  /** @xstate-layout N4IgpgJg5mDOIC5RQK4EMBOaB2AXMYAdNimAG5oDEAkgHLUDC1AggEoD6DbA4swNoAGALqJQABwD2sAJa5pE7KJAAPRABYATAFZCARgDsWgWrX7NATg0BmKwBoQAT0RXdAwlt0A2T+asaB+sY+ngC+IfaomDj4RCTkVKwAogwAEswAWmyCIkggkjJyCkqqCJo6BkYmZhqWNvZOCAAcuoRWAu26ap2NnlreYRHoWHgEhNLYAMYSALZiADZguFQAygDyADKM1AAqbOwAIqsMAKoAsom026vL2Ur5svKKuSWejfqEjQKNVt9e+uZdNT1RAabSEATaAS6LRqRrmARWExqAYgSLDGJjSYzeaLKiHE7nS7XTirU4ABXWiSuN2EdykDyKz0Qrhs7k82k8ul0bx5nmBCBsjUI5iMCPZHkRjQ0KLR0VG4ymswWS0oSVSGSytNy90KT1AJRZVjZHK5PP0PX5Gk07naCKsWkCWksai0MqGcqIYGwzGwaDm0hksEozDJrFWACE9qHEptTnRNTlxPTdcVmQJvIRPIYBFotNZDFz+Wp7YQ1Lafr4NCyAW6oiNPd7ff7A6rkmlMqxbtrk49UwgvJzWm8875Oea+Y51CWy+0K35q8jwqj3fXCBgwAAzUgYABeElbADFjolWOlVuxo8sLrtDl2kwVe0z+3bjX1Tebx-ytC4PqKupyNEaJ19FrdFRnXLcwF3fcQzDSMOAPeN1jvPIe0ZfU01ZPoTW5D8LUnBB2SFNp2hMGorE5GFQI9NdN23PdW3VDsUJ1R8MOfLDxU5XDeX5c0dClIxKjhUx9CsajVzQMQMAkAAjNAICobgLhPPZEOYWhMhYtC9RUZlvBaH5DHIsd8IaTxrVcUjzE6eFzBFCSMSkmT5MUxj2wTOkH3QvT+wModjNHAwzMQGEdF6UiLNeRErBApdZVXMQvQgaQvXwA9pAwaYqHUzTmHYRDWFOZh9n4LV7wZXSSlBB09F0bRdHtHN9G0IselaJrzECEVPD8V14pXDEkuwFK0rADKsqoLhaAYGNPO7byqpBbR3i5BqmodVqCN6HR4XaGFSK0b5F0GOsMSmPAsFwCQJuyiB90Q2hmE2ZjytQxa+0AnNCCrK0rT6SwRKLaFCBayp7OOtRzEaRzRgu3ArpuzK7v3abZvWeaKpTJ8vp0X7NBdHxAIBL96r0bM828TQc1CAazrhhQEbQa7boU-dEgAKWSY5dk7N7WJ86rPjx+qCYB4mgQIwC1GFbwWqhXpQQ0WnTrAz0ACswAmFAljchgIzDElyUpK5tI+p8-EaIVzHZKGfk0MxYstFrwVtWELLaFrYY1rWdYUqaDfPMk2CYZ6zcqz7hZ+0X-qJoGCO5IUPCzAxYRMbwrbCJdsAkCA4CUBKYi8iOnwAWgnBpy9d20a9ruLVZouIKGL7H2M0S1ofBf8C20WF4RV5d6aIBVsWVNAW7Y3yANLGx7X0QIbCzSWGj8TxS2zbkvC6+FtG9wgvR9P0AwDCfBeZYnM2zfR6odXrGiLCjQchQIoRhF10z3iD6IkU+loQJ0WgQiMDyT4PxAJ8UHG0eyvUvi6F8KYPezk5L+1-n2RqxZSzeFeDteqvVl6IHZOYTMkIXDpkMF0fqDdErJVSiMVmqCnzciOqWSEgEgJlmsLofkHsWFGHtLUIBlDB5q0IPDRGrN7oMPYlaDBrwzDz2sL4BEWg2rvG8FCFqsJvhWwHoXUYYBNba11uPBaJdpHQxaGYeyfQabXwdM7I0fVlH-ghnvDc4wj47hQaY1uvlJQyx8PZfQvQYGdHwaUdooNRQ0yhNTE6wiaLyXViYrGk9qoWNBlDHqtjoT6G4WWYUkIBA2xqt+euCTVzrgmAACzQF4xSUjfJMKFGUCEVsDqcIfjoUwRgbJwNcHCcwWcQhAA */
  types: {} as {
    context: GuaranteeContext;
    events: GuaranteeEvent;
  },
  id: 'guarantee',
  initial: 'nueva',
  context: initialContext,
  states: {
    nueva: {
      meta: {
        label: 'Nueva',
        description: 'Garantía recién creada, pendiente de iniciar carga de datos.',
        color: '#e8f4f8',
        textColor: '#0c5460',
      },
      on: {
        INICIAR_CARGA: {
          target: 'incompleta',
          actions: assign({
            fechaCreacion: () => new Date().toISOString(),
            observaciones: () => 'Carga iniciada.',
          }),
        },
        RECHAZAR: {
          target: 'rechazada',
          actions: assign({
            observaciones: ({ event }) =>
              `Rechazada en estado Nueva.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    incompleta: {
      meta: {
        label: 'Incompleta',
        description: 'Faltan documentos o información obligatoria del solicitante.',
        color: '#fff3cd',
        textColor: '#856404',
      },
      on: {
        SOLICITAR_DOCUMENTOS: {
          target: 'incompleta',
          actions: assign({
            intentosFallidos: ({ context }) => context.intentosFallidos + 1,
            observaciones: () => 'Documentación solicitada nuevamente.',
          }),
        },
        DOCUMENTOS_COMPLETOS: {
          target: 'enAnalisis',
          actions: assign({
            documentos: ({ context }) => [...context.documentos, `DOC-${Date.now()}`],
            observaciones: () => 'Documentación completa, pasa a análisis.',
          }),
        },
        RECHAZAR: {
          target: 'rechazada',
          actions: assign({
            observaciones: ({ event }) =>
              `Rechazada en estado Incompleta.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    enAnalisis: {
      meta: {
        label: 'En Análisis',
        description: 'La solicitud está siendo evaluada por el equipo de riesgo.',
        color: '#fff3cd',
        textColor: '#856404',
      },
      on: {
        APROBAR_PRELIMINAR: {
          target: 'refuerzo',
          actions: assign({
            evaluaciones: ({ context }) => [...context.evaluaciones, `EVAL-PRELIMINAR-${Date.now()}`],
            observaciones: () => 'Aprobación preliminar con condiciones.',
          }),
        },
        RECHAZAR: {
          target: 'rechazada',
          actions: assign({
            observaciones: ({ event }) =>
              `Rechazada en estado En Análisis.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    refuerzo: {
      meta: {
        label: 'En Análisis Pendiente Refuerzo',
        description: 'Se requiere documentación adicional o garantía complementaria.',
        color: '#fff3cd',
        textColor: '#856404',
      },
      on: {
        REFUERZO_PRESENTADO: {
          target: 'enAnalisis',
          actions: assign({
            documentos: ({ context }) => [...context.documentos, `DOC-REFUERZO-${Date.now()}`],
            observaciones: () => 'Refuerzo presentado, retorna a análisis.',
          }),
        },
        APROBAR_FINAL: {
          target: 'aprobada',
          actions: assign({
            evaluaciones: ({ context }) => [...context.evaluaciones, `EVAL-FINAL-${Date.now()}`],
            fechaAprobacion: () => new Date().toISOString(),
            observaciones: () => 'Aprobación final otorgada.',
          }),
        },
        RECHAZAR: {
          target: 'rechazada',
          actions: assign({
            observaciones: ({ event }) =>
              `Rechazada en estado Refuerzo.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    aprobada: {
      meta: {
        label: 'Aprobada',
        description: 'La garantía fue aprobada preliminarmente.',
        color: '#d4edda',
        textColor: '#155724',
      },
      on: {
        GENERAR_FIANZA: {
          target: 'pendienteFirma',
          actions: assign({
            montoFianza: ({ event }) => event.montoFianza ?? null,
            observaciones: ({ event }) =>
              `Fianza generada${event.montoFianza ? ' por $' + event.montoFianza : ''}.`,
          }),
        },
        RECHAZAR: {
          target: 'rechazada',
          actions: assign({
            observaciones: ({ event }) =>
              `Rechazada en estado Aprobada.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    pendienteFirma: {
      meta: {
        label: 'Pendiente Firma Fianza',
        description: 'Esperando la firma del contrato de fianza por todas las partes.',
        color: '#d4edda',
        textColor: '#155724',
      },
      on: {
        FIANZA_FIRMADA: {
          target: 'contratoFirmado',
          actions: assign({
            observaciones: () => 'Fianza firmada por todas las partes.',
          }),
        },
        CANCELAR: {
          target: 'baja',
          actions: assign({
            observaciones: ({ event }) =>
              `Cancelada en estado Pendiente Firma.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
      },
    },
    contratoFirmado: {
      meta: {
        label: 'Contrato Locación Firmado',
        description: 'La fianza y el contrato de locación fueron firmados.',
        color: '#d4edda',
        textColor: '#155724',
      },
      on: {
        FINALIZAR: {
          target: 'finalizada',
          actions: assign({
            observaciones: () => 'Garantía finalizada exitosamente.',
          }),
        },
        CANCELAR: {
          target: 'baja',
          actions: assign({
            observaciones: ({ event }) =>
              `Cancelada en estado Contrato Firmado.${event.razon ? ' Razón: ' + event.razon : ''}`,
          }),
        },
        EJECUTAR: {
          target: 'ejecutada',
          actions: assign({
            observaciones: () => 'Garantía ejecutada por incumplimiento.',
          }),
        },
      },
    },
    ejecutada: {
      meta: {
        label: 'Ejecutada',
        description: 'La garantía fue ejecutada por incumplimiento.',
        color: '#fff3cd',
        textColor: '#856404',
      },
      on: {
        COBRO_COMPLETO: {
          target: 'finalizada',
          actions: assign({
            observaciones: () => 'Cobro completo realizado, garantía finalizada.',
          }),
        },
        COBRO_PARCIAL: {
          target: 'contratoFirmado',
          actions: assign({
            observaciones: () => 'Cobro parcial, retorna a Contrato Firmado para seguimiento.',
          }),
        },
      },
    },
    finalizada: {
      meta: {
        label: 'Finalizada',
        description: 'El proceso de garantía concluyó exitosamente.',
        color: '#cce5ff',
        textColor: '#004085',
      },
      type: 'final',
    },
    baja: {
      meta: {
        label: 'Baja',
        description: 'La garantía fue dada de baja por cancelación.',
        color: '#f8f9fa',
        textColor: '#383d41',
      },
      type: 'final',
    },
    rechazada: {
      meta: {
        label: 'Rechazada',
        description: 'La solicitud de garantía fue rechazada.',
        color: '#f8d7da',
        textColor: '#721c24',
      },
      type: 'final',
    },
  },
});

export function getValidTransitions(stateValue: string): TransitionDef[] {
  const transitions: Record<string, TransitionDef[]> = {
    nueva: [
      { event: 'INICIAR_CARGA', target: 'incompleta', label: 'Iniciar Carga' },
      { event: 'RECHAZAR', target: 'rechazada', label: 'Rechazar' },
    ],
    incompleta: [
      { event: 'SOLICITAR_DOCUMENTOS', target: 'incompleta', label: 'Solicitar Documentos' },
      { event: 'DOCUMENTOS_COMPLETOS', target: 'enAnalisis', label: 'Documentos Completos' },
      { event: 'RECHAZAR', target: 'rechazada', label: 'Rechazar' },
    ],
    enAnalisis: [
      { event: 'APROBAR_PRELIMINAR', target: 'refuerzo', label: 'Aprobar Preliminar' },
      { event: 'RECHAZAR', target: 'rechazada', label: 'Rechazar' },
    ],
    refuerzo: [
      { event: 'REFUERZO_PRESENTADO', target: 'enAnalisis', label: 'Refuerzo Presentado' },
      { event: 'APROBAR_FINAL', target: 'aprobada', label: 'Aprobar Final' },
      { event: 'RECHAZAR', target: 'rechazada', label: 'Rechazar' },
    ],
    aprobada: [
      { event: 'GENERAR_FIANZA', target: 'pendienteFirma', label: 'Generar Fianza' },
      { event: 'RECHAZAR', target: 'rechazada', label: 'Rechazar' },
    ],
    pendienteFirma: [
      { event: 'FIANZA_FIRMADA', target: 'contratoFirmado', label: 'Fianza Firmada' },
      { event: 'CANCELAR', target: 'baja', label: 'Cancelar' },
    ],
    contratoFirmado: [
      { event: 'FINALIZAR', target: 'finalizada', label: 'Finalizar' },
      { event: 'CANCELAR', target: 'baja', label: 'Cancelar' },
      { event: 'EJECUTAR', target: 'ejecutada', label: 'Ejecutar' },
    ],
    ejecutada: [
      { event: 'COBRO_COMPLETO', target: 'finalizada', label: 'Cobro Completo' },
      { event: 'COBRO_PARCIAL', target: 'contratoFirmado', label: 'Cobro Parcial' },
    ],
    finalizada: [],
    baja: [],
    rechazada: [],
  };
  return transitions[stateValue] ?? [];
}

export function getStateMeta(stateValue: string) {
  const meta = guaranteeMachine.config.states?.[stateValue]?.meta;
  if (meta && typeof meta === 'object') {
    return meta as {
      label: string;
      description: string;
      color: string;
      textColor: string;
    };
  }
  return {
    label: stateValue,
    description: '',
    color: '#f8f9fa',
    textColor: '#383d41',
  };
}
