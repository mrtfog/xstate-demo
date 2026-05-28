import { getStateMeta } from '../../../machines/guarantee/guarantee.machine';
import { MAIN_FLOW_STATES } from '../../../types/guarantee.types';


interface StateFlowProps {
  currentState: string;
}

const ALL_STATES = [...MAIN_FLOW_STATES, 'ejecutada', 'baja', 'rechazada'] as const;

const FLOW_EDGES: [string, string][] = [
  ['nueva', 'incompleta'], ['nueva', 'rechazada'],
  ['incompleta', 'incompleta'], ['incompleta', 'enAnalisis'], ['incompleta', 'rechazada'],
  ['enAnalisis', 'refuerzo'], ['enAnalisis', 'rechazada'],
  ['refuerzo', 'enAnalisis'], ['refuerzo', 'aprobada'], ['refuerzo', 'rechazada'],
  ['aprobada', 'pendienteFirma'], ['aprobada', 'rechazada'],
  ['pendienteFirma', 'contratoFirmado'], ['pendienteFirma', 'baja'],
  ['contratoFirmado', 'finalizada'], ['contratoFirmado', 'baja'], ['contratoFirmado', 'ejecutada'],
  ['ejecutada', 'finalizada'], ['ejecutada', 'contratoFirmado'],
];

export function StateFlow({ currentState }: StateFlowProps) {
  return (
    <div className="state-flow card">
      <h3>Flujo de Estados</h3>
      <div className="flow-grid">
        {ALL_STATES.map((state) => {
          const meta = getStateMeta(state);
          const isCurrent = state === currentState;
          return (
            <div
              key={state}
              className={`flow-node ${isCurrent ? 'current' : ''}`}
              style={{
                backgroundColor: isCurrent ? meta.color : '#fff',
                borderColor: isCurrent ? meta.textColor : '#dee2e6',
              }}
            >
              <span className="flow-label" style={{ color: isCurrent ? meta.textColor : '#495057' }}>
                {meta.label}
              </span>
              {isCurrent && <span className="flow-active-badge">Activo</span>}
            </div>
          );
        })}
      </div>
      <div className="flow-edges-legend">
        <h4>Transiciones Válidas</h4>
        <ul className="edges-list">
          {FLOW_EDGES.map(([from, to], idx) => {
            const fromMeta = getStateMeta(from);
            const toMeta = getStateMeta(to);
            const isActive = from === currentState;
            return (
              <li key={idx} className={isActive ? 'active-edge' : ''} style={isActive ? { color: fromMeta.textColor, fontWeight: 600 } : undefined}>
                <span className="edge-from" style={{ color: fromMeta.textColor }}>{fromMeta.label}</span>
                <span className="edge-arrow">→</span>
                <span className="edge-to" style={{ color: toMeta.textColor }}>{toMeta.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
