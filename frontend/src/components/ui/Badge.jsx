const VARIANTS = {
  medico:      { bg: 'var(--color-primary-light)', color: 'var(--color-primary)', label: 'Médico' },
  enfermeiro:  { bg: 'var(--color-success-light)', color: 'var(--color-success)', label: 'Enfermeiro' },
  coordenador: { bg: 'var(--color-warning-light)', color: 'var(--color-warning)', label: 'Coordenador' },
  lactente:    { bg: 'rgba(244, 63, 94, 0.14)', color: '#fb7185', label: 'Lactente' },
  crianca:     { bg: 'rgba(56, 189, 248, 0.14)', color: '#38bdf8', label: 'Criança' },
  adolescente: { bg: 'rgba(168, 85, 247, 0.14)', color: '#c084fc', label: 'Adolescente' },
  alerta:      { bg: 'var(--color-danger-light)', color: 'var(--color-danger)', label: 'Alerta' },
  normal:      { bg: 'var(--color-success-light)', color: 'var(--color-success)', label: 'Normal' },
};

export function Badge({ type, children }) {
  const v = VARIANTS[type?.toLowerCase()] || { bg: 'rgba(255, 255, 255, 0.08)', color: 'var(--color-text-muted)' };
  return (
    <span style={{
      background: v.bg,
      color: v.color,
      padding: '2px 8px',
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 500,
      whiteSpace: 'nowrap',
    }}>
      {children || v.label}
    </span>
  );
}
