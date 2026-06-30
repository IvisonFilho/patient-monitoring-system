import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// ─── SVG Icons ───────────────────────────────────────────────────────────────
const MonitorIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const PatientsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const BedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
  </svg>
);

const RxIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const EvolucaoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const InsumosIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const AssistenciaIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const SupervisaoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const NAV = [
  { to: '/app/monitoramento', label: 'Monitoramento', modulo: 'monitoramento', icon: <MonitorIcon /> },
  { to: '/app/pacientes', label: 'Pacientes', modulo: 'pacientes', icon: <PatientsIcon /> },
  { to: '/app/leitos', label: 'Leitos', modulo: 'leitos', icon: <BedIcon /> },
  { to: '/app/prescricoes', label: 'Prescrições', modulo: 'prescricoes', icon: <RxIcon /> },
  { to: '/app/evolucao', label: 'Evolução', modulo: 'evolucao', icon: <EvolucaoIcon /> },
  { to: '/app/insumos', label: 'Insumos', modulo: 'insumos', icon: <InsumosIcon /> },
  { to: '/app/assistencia', label: 'Assistência', modulo: 'assistencia', icon: <AssistenciaIcon /> },
  { to: '/app/supervisao', label: 'Supervisão', modulo: 'supervisao', icon: <SupervisaoIcon /> },
];

const PERFIL_LABEL = {
  MEDICO: 'Médico',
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
      width: 240, background: 'var(--color-surface)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column',
      minHeight: '100vh', flexShrink: 0,
    }}>
      {/* Brand Header */}
      <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 4px var(--color-primary-light))' }}>
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
          <span>UTI Pediátrica</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--color-text-faint)', marginTop: 4, letterSpacing: '0.05em', fontWeight: 600 }}>UFRN · DIM0518</div>
      </div>

      {/* User Info */}
      <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text)' }}>{user?.nomeCompleto}</div>
        <div style={{
          fontSize: 10, marginTop: 4,
          color: 'var(--color-primary)',
          background: 'var(--color-primary-light)',
          display: 'inline-flex',
          padding: '2px 10px',
          borderRadius: 20,
          fontWeight: 600,
        }}>
          {PERFIL_LABEL[user?.perfil] || user?.perfil}
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-text-faint)', padding: '0 8px 6px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Menu Principal
        </div>
        {NAV.map(({ to, label, modulo, icon }) => {
          const allowed = can(modulo);
          return (
            <NavLink
              key={to}
              to={allowed ? to : '#'}
              onClick={(e) => !allowed && e.preventDefault()}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: 'var(--radius-md)',
                fontSize: 13,
                color: !allowed
                  ? 'var(--color-text-faint)'
                  : isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                background: isActive && allowed ? 'var(--color-primary-light)' : 'transparent',
                cursor: allowed ? 'pointer' : 'not-allowed',
                fontWeight: isActive && allowed ? 600 : 500,
                transition: 'all 0.15s ease',
              })}
            >
              {({ isActive }) => (
                <>
                  <span style={{
                    width: 26,
                    minWidth: 26,
                    height: 26,
                    borderRadius: 6,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: allowed
                      ? (isActive ? 'var(--color-primary)' : 'rgba(255,255,255,0.03)')
                      : 'rgba(255,255,255,0.01)',
                    color: allowed
                      ? (isActive ? '#070a12' : 'var(--color-primary)')
                      : 'var(--color-text-faint)',
                    transition: 'all 0.15s ease',
                  }}>
                    {icon}
                  </span>
                  <span style={{ flex: 1 }}>{label}</span>
                  {!allowed && (
                    <span style={{
                      fontSize: 9,
                      color: 'var(--color-text-faint)',
                      border: '1px solid var(--color-border)',
                      padding: '1px 5px',
                      borderRadius: 4,
                      background: 'rgba(0,0,0,0.1)'
                    }}>Bloq.</span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--color-border)' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', padding: '8px 10px', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)', background: 'transparent',
            color: 'var(--color-text-muted)', fontSize: 13, fontWeight: 500, textAlign: 'left',
            display: 'flex', alignItems: 'center', gap: 8,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sair do Sistema</span>
        </button>
      </div>
    </aside>
  );
}
