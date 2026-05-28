import { useGuaranteeStore } from '../../../stores';

export function ContextInspector() {
  const context = useGuaranteeStore((state) => state.context);

  return (
    <div className="context-inspector card">
      <h3>Inspector de Contexto (Zustand + xState)</h3>
      <pre className="context-pre">{JSON.stringify(context, null, 2)}</pre>
    </div>
  );
}

