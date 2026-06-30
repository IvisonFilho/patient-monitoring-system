import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const NAV = [
  { to: '/app/monitoramento', label: 'Monitoramento', modulo: 'monitoramento', icon: 'M' },
  { to: '/app/pacientes', label: 'Pacientes', modulo: 'pacientes', icon: 'P' },
  { to: '/app/leitos', label: 'Leitos', modulo: 'leitos', icon: 'L' },
  { to: '/app/prescricoes', label: 'Prescricoes', modulo: 'prescricoes', icon: 'Rx' },
  { to: '/app/evolucao', label: 'Evolucao', modulo: 'evolucao', icon: 'Ev' },
  { to: '/app/insumos', label: 'Insumos', modulo: 'insumos', icon: 'In' },
  { to: '/app/assistencia', label: 'Assistencia', modulo: 'assistencia', icon: 'As' },
  { to: '/app/supervisao', label: 'Supervisao', modulo: 'supervisao', icon: 'Su' },
];

const PERFIL_LABEL = {
  MEDICO: 'Medico',
  ENFERMEIRO: 'Enfermeiro',
  COORDENADOR: 'Coordenador',
};

export function Sidebar() {
  const { user, can, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside style={{
      width: 220, background: 'var(--color-surface)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column',
      minHeight: '100vh', flexShrink: 0,
    }}>
      <div style={{ padding: '1.25rem 1rem', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
          UTI Pediatrica
        </div>
        <div style={{ fontSize: 11, color: 'var(--color-text-faint)', marginTop: 2 }}>UFRN - DIM0518</div>
      </div>

      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontWeight: 500, fontSize: 13 }}>{user?.nomeCompleto}</div>
        <div style={{
          fontSize: 11, marginTop: 2,
          color: 'var(--color-primary)',
          background: 'var(--color-primary-light)',
          display: 'inline-block',
          padding: '1px 8px',
          borderRadius: 20,
        }}>
          {PERFIL_LABEL[user?.perfil] || user?.perfil}
        </div>
      </div>

      <nav style={{ flex: 1, padding: '0.5rem 0.5rem' }}>
        <div style={{ fontSize: 10, color: 'var(--color-text-faint)', padding: '6px 8px 4px', textTransform: 'uppercase', letterSpacing: 0 }}>
          Menu
        </div>
        {NAV.map(({ to, label, modulo, icon }) => {
          const allowed = can(modulo);
          return (
            <NavLink
              key={to}
              to={allowed ? to : '#'}
              onClick={(e) => !allowed && e.preventDefault()}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 8px', borderRadius: 'var(--radius-sm)',
                marginBottom: 2, fontSize: 13,
                color: !allowed
                  ? 'var(--color-text-faint)'
                  : isActive ? 'var(--color-primary)' : 'var(--color-text)',
                background: isActive && allowed ? 'var(--color-primary-light)' : 'transparent',
                cursor: allowed ? 'pointer' : 'not-allowed',
                fontWeight: isActive && allowed ? 500 : 400,
              })}
            >
              <span style={{
                width: 22,
                minWidth: 22,
                height: 22,
                borderRadius: 6,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 700,
                background: allowed ? 'var(--color-primary-light)' : '#f1f5f9',
                color: allowed ? 'var(--color-primary)' : 'var(--color-text-faint)',
              }}>{icon}</span>
              <span style={{ flex: 1 }}>{label}</span>
              {!allowed && <span style={{ fontSize: 10, color: 'var(--color-text-faint)' }}>bloq.</span>}
            </NavLink>
          );
        })}
      </nav>

      <div style={{ padding: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', padding: '7px 8px', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)', background: 'transparent',
            color: 'var(--color-text-muted)', fontSize: 13, textAlign: 'left',
          }}
        >
          Sair
        </button>
      </div>
    </aside>
  );
}
