import { getStateMeta } from '../../../machines/guarantee/guarantee.machine';
import { MAIN_FLOW_STATES } from '../../../types/guarantee.types';


interface ProgressBarProps {
  currentState: string;
}

export function ProgressBar({ currentState }: ProgressBarProps) {
  const currentIndex = MAIN_FLOW_STATES.indexOf(currentState as any);

  return (
    <div className="progress-bar card">
      <h3>Progreso (8 Estados Principales)</h3>
      <div className="progress-track">
        {MAIN_FLOW_STATES.map((state, index) => {
          const meta = getStateMeta(state);
          const isActive = index === currentIndex;
          const isCompleted = currentIndex !== -1 && index < currentIndex;
          const isPending = currentIndex !== -1 && index > currentIndex;

          return (
            <div key={state} className="progress-step">
              <div
                className={`progress-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isPending ? 'pending' : ''}`}
                style={{
                  backgroundColor: isActive ? meta.color : isCompleted ? meta.color : '#e9ecef',
                  borderColor: isActive ? meta.textColor : isCompleted ? meta.textColor : '#ced4da',
                }}
              >
                <span style={{ color: isActive || isCompleted ? meta.textColor : '#6c757d' }}>
                  {index + 1}
                </span>
              </div>
              <span
                className={`progress-label ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                style={{
                  color: isActive ? meta.textColor : isCompleted ? meta.textColor : '#6c757d',
                }}
              >
                {meta.label}
              </span>
              {index < MAIN_FLOW_STATES.length - 1 && (
                <div className={`progress-connector ${isCompleted ? 'completed' : ''}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
