import { useAppSelector } from '../../../core/hooks/useAppDispatch';

export function GuaranteeInfo() {
  const context = useAppSelector((state) => state.guarantee.context);

  const formatCurrency = (val: number | null) => {
    if (val == null) return '-';
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(val);
  };

  const formatDate = (iso: string | null) => {
    if (!iso) return '-';
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="guarantee-info card">
      <h2>Información de la Garantía</h2>
      <div className="info-grid">
        <div className="info-item"><span className="info-label">ID Garantía</span><span className="info-value">{context.guaranteeId}</span></div>
        <div className="info-item"><span className="info-label">ID Inquilino</span><span className="info-value">{context.inquilinoId}</span></div>
        <div className="info-item full"><span className="info-label">Propiedad</span><span className="info-value">{context.propiedad}</span></div>
        <div className="info-item"><span className="info-label">Alquiler Mensual</span><span className="info-value">{formatCurrency(context.alquiler)}</span></div>
        <div className="info-item"><span className="info-label">Monto Fianza</span><span className="info-value">{formatCurrency(context.montoFianza)}</span></div>
        <div className="info-item"><span className="info-label">Fecha Creación</span><span className="info-value">{formatDate(context.fechaCreacion)}</span></div>
        <div className="info-item"><span className="info-label">Fecha Aprobación</span><span className="info-value">{formatDate(context.fechaAprobacion)}</span></div>
        <div className="info-item"><span className="info-label">Intentos Fallidos</span><span className="info-value">{context.intentosFallidos}</span></div>
        <div className="info-item full"><span className="info-label">Observaciones</span><span className="info-value">{context.observaciones || '-'}</span></div>
      </div>
    </div>
  );
}
