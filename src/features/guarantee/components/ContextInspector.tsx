import { useAppSelector } from '../../../core/hooks/useAppDispatch';

export function ContextInspector() {
  const context = useAppSelector((state) => state.guarantee.context);

  return (
    <div className="context-inspector card">
      <h3>Inspector de Contexto (Redux + xState)</h3>
      <pre className="context-pre">{JSON.stringify(context, null, 2)}</pre>
    </div>
  );
}
