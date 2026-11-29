// Alerta visual reutilizable para mensajes de éxito o error.
function Alert({ tipo = 'exito', children, onCerrar }) {
  if (!children) return null;
  return (
    <div className={`alert alert-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span className="alert-icono" aria-hidden="true">
        {tipo === 'error' ? '⚠️' : '✨'}
      </span>
      <span className="alert-texto">{children}</span>
      {onCerrar && (
        <button type="button" className="alert-cerrar" onClick={onCerrar} aria-label="Cerrar mensaje">
          ×
        </button>
      )}
    </div>
  );
}

export default Alert;
