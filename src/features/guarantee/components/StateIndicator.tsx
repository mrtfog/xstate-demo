import { getStateMeta } from '../../../machines/guarantee/guarantee.machine';

interface StateIndicatorProps {
  stateValue: string;
}

export function StateIndicator({ stateValue }: StateIndicatorProps) {
  const meta = getStateMeta(stateValue);
  return (
    <div className="state-indicator card" style={{ backgroundColor: meta.color }}>
      <div className="state-badge">
        <span className="state-label" style={{ color: meta.textColor }}>
          {meta.label}
        </span>
        <span className="state-value" style={{ color: meta.textColor }}>
          {stateValue}
        </span>
      </div>
      <p className="state-description" style={{ color: meta.textColor }}>
        {meta.description}
      </p>
    </div>
  );
}
