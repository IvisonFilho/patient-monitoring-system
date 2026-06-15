const VARIANTS = {
  medico:      { bg: '#eff6ff', color: '#1e40af', label: 'Médico' },
  enfermeiro:  { bg: '#f0fdf4', color: '#166534', label: 'Enfermeiro' },
  coordenador: { bg: '#fef3c7', color: '#92400e', label: 'Coordenador' },
  lactente:    { bg: '#fdf2f8', color: '#831843', label: 'Lactente' },
  crianca:     { bg: '#eff6ff', color: '#1e40af', label: 'Criança' },
  adolescente: { bg: '#f0fdf4', color: '#166534', label: 'Adolescente' },
  alerta:      { bg: '#fef2f2', color: '#991b1b', label: 'Alerta' },
  normal:      { bg: '#f0fdf4', color: '#166534', label: 'Normal' },
};

export function Badge({ type, children }) {
  const v = VARIANTS[type?.toLowerCase()] || { bg: '#f1f5f9', color: '#475569' };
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
