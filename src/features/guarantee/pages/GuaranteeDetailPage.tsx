import { useParams } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../../core/hooks/useAppDispatch';
import { resetGuarantee } from '../../../stores/guarantee.slice';
import { logoutThunk } from '../../../stores/auth.slice';
import { StateIndicator } from '../components/StateIndicator';
import { ProgressBar } from '../components/ProgressBar';
import { ActionButtons } from '../components/ActionButtons';
import { GuaranteeInfo } from '../components/GuaranteeInfo';
import { StateFlow } from '../components/StateFlow';
import { ContextInspector } from '../components/ContextInspector';
import { useGuaranteeActions } from '../hooks/useGuaranteeActions';

export function GuaranteeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentState } = useGuaranteeActions();
  const isLoading = useAppSelector((state) => state.guarantee.isLoading);

  const handleReset = () => {
    dispatch(resetGuarantee());
    window.location.reload();
  };

  const handleLogout = () => {
    dispatch(logoutThunk());
  };

  return (
    <div className="guarantee-manager">
      <header className="manager-header">
        <div className="header-row">
          <div>
            <h1>Finaer Argentina — Gestor de Garantías</h1>
            <p className="manager-subtitle">
              Máquina de estados con xState v5 + Redux + Async Bridge
            </p>
            <p className="manager-id">Viendo garantía: <strong>{id}</strong></p>
          </div>
          <div className="header-actions">
            {isLoading && <span className="loading-badge">Procesando...</span>}
            <button type="button" className="reset-btn" onClick={handleReset}>
              Reiniciar Máquina
            </button>
            <button type="button" className="logout-btn" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <div className="manager-layout">
        <div className="manager-main">
          <StateIndicator stateValue={currentState} />
          <ProgressBar currentState={currentState} />
          <ActionButtons stateValue={currentState} />
          <GuaranteeInfo />
        </div>
        <div className="manager-side">
          <StateFlow currentState={currentState} />
          <ContextInspector />
        </div>
      </div>
    </div>
  );
}
