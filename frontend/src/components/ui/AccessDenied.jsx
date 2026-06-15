export function AccessDenied() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '4rem 2rem', gap: '1rem',
      color: 'var(--color-text-muted)',
    }}>
      <span style={{ fontSize: 48 }}>🔒</span>
      <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--color-text)' }}>
        Acesso restrito
      </h2>
      <p style={{ fontSize: 14 }}>
        Seu perfil não tem permissão para acessar esta área.
      </p>
    </div>
  );
}
