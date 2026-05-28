import { useMemo } from 'react';
import { getValidTransitions } from '../../../machines/guarantee/guarantee.machine';
import { useGuaranteeActions } from '../hooks/useGuaranteeActions';
import type { GuaranteeEvent } from '../../../types/guarantee.types';

interface ActionButtonsProps {
  stateValue: string;
}

export function ActionButtons({ stateValue }: ActionButtonsProps) {
  const { sendAction, isLoading } = useGuaranteeActions();
  const transitions = useMemo(() => getValidTransitions(stateValue), [stateValue]);

  const handleClick = (eventType: string) => {
    let event: GuaranteeEvent;
    switch (eventType) {
      case 'GENERAR_FIANZA':
        event = { type: 'GENERAR_FIANZA', montoFianza: 15000 };
        break;
      case 'CANCELAR':
        event = { type: 'CANCELAR', razon: 'Cancelado por el usuario' };
        break;
      case 'RECHAZAR':
        event = { type: 'RECHAZAR', razon: 'Rechazado por políticas de riesgo' };
        break;
      default:
        event = { type: eventType } as GuaranteeEvent;
        break;
    }
    sendAction(event);
  };

  if (transitions.length === 0) {
    return (
      <div className="action-buttons card">
        <h3>Acciones Disponibles</h3>
        <p className="no-actions">No hay acciones disponibles para este estado final.</p>
      </div>
    );
  }

  return (
    <div className="action-buttons card">
      <h3>Acciones Disponibles</h3>
      <div className="button-grid">
        {transitions.map((t) => (
          <button
            key={t.event}
            className={`action-btn btn-${t.target}`}
            onClick={() => handleClick(t.event)}
            type="button"
            disabled={isLoading}
          >
            <span className="btn-label">{t.label}</span>
            <span className="btn-target">→ {t.target}</span>
            {isLoading && <span className="btn-spinner-small" />}
          </button>
        ))}
      </div>
    </div>
  );
}
