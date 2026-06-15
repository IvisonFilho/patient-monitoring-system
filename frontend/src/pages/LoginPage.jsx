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
      minHeight: '100vh', background: 'var(--color-bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>❤️</div>
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>UTI Pediátrica</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginTop: 4 }}>
            Sistema de Monitoramento de Pacientes · UFRN
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)', padding: '1.5rem',
          boxShadow: 'var(--shadow-md)',
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-muted)', display: 'block', marginBottom: 4 }}>
                Usuário
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ex: dr.lucas"
                required
                style={{
                  width: '100%', padding: '8px 10px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)', outline: 'none',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-muted)', display: 'block', marginBottom: 4 }}>
                Senha
              </label>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: '100%', padding: '8px 10px', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)', outline: 'none',
                }}
              />
            </div>

            {error && (
              <div style={{
                background: 'var(--color-danger-light)', color: 'var(--color-danger)',
                padding: '8px 10px', borderRadius: 'var(--radius-sm)', fontSize: 12,
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '9px', background: 'var(--color-primary)',
                color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
                fontWeight: 600, fontSize: 14, marginTop: 4,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          {/* Atalhos de dev */}
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: 11, color: 'var(--color-text-faint)', marginBottom: 6 }}>
              Acesso rápido (dev):
            </p>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                { user: 'dr.lucas', label: '👨‍⚕️ Médico' },
                { user: 'enf.carla', label: '👩‍⚕️ Enfermeira' },
                { user: 'coord.renata', label: '📊 Coord.' },
              ].map(({ user, label }) => (
                <button
                  key={user}
                  onClick={() => quickLogin(user)}
                  style={{
                    flex: 1, padding: '5px 4px', fontSize: 10,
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
