import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login(username, senha);
      login(data.token, { nomeCompleto: data.nomeCompleto, perfil: data.perfil });
      navigate('/app/pacientes');
    } catch (err) {
      setError(err.response?.status === 401 ? 'Usuário ou senha incorretos.' : 'Erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  }

  const quickLogin = (user) => { setUsername(user); setSenha('senha123'); };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative large backdrop radial glow */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
        top: '20%',
        left: '20%',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(52, 211, 153, 0.05) 0%, transparent 70%)',
        bottom: '10%',
        right: '10%',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: 400, zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: '50%', background: 'var(--color-primary-light)', marginBottom: 16 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 4px var(--color-primary-light))' }}>
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#f3f4f6', letterSpacing: '-0.02em' }}>UTI Pediátrica</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginTop: 6 }}>
            Central de Monitoramento e Prontuários · UFRN
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Top card subtle line glow */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
          }} />

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Usuário
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ex: dr.lucas"
                required
                style={{
                  width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--color-bg)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Senha
              </label>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--color-bg)',
                  color: 'var(--color-text)',
                }}
              />
            </div>

            {error && (
              <div style={{
                background: 'var(--color-danger-light)', color: 'var(--color-danger)',
                padding: '10px 12px', borderRadius: 'var(--radius-md)', fontSize: 13,
                border: '1px solid rgba(248, 113, 113, 0.2)', fontWeight: 500,
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '11px', background: 'var(--color-primary)',
                color: '#070a12', border: 'none', borderRadius: 'var(--radius-md)',
                fontWeight: 700, fontSize: 14, marginTop: 4,
                boxShadow: '0 4px 14px rgba(56, 189, 248, 0.3)',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Entrando...' : 'Entrar no Sistema'}
            </button>
          </form>

          {/* Dev Quick Access */}
          <div style={{ marginTop: '1.75rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-faint)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Acesso rápido (Ambiente Dev):
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { user: 'dr.lucas', label: 'Médico' },
                { user: 'enf.carla', label: 'Enfermeira' },
                { user: 'coord.renata', label: 'Coordenadora' },
              ].map(({ user, label }) => (
                <button
                  key={user}
                  onClick={() => quickLogin(user)}
                  style={{
                    flex: 1, padding: '6px 4px', fontSize: 11, fontWeight: 600,
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)', background: 'var(--color-bg)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
