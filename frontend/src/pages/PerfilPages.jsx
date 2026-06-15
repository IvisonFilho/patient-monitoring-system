import { useQuery } from '@tanstack/react-query';
import { prescricoesApi, evolucaoApi, insumosApi, assistenciaApi, supervisaoApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';
import { AccessDenied } from '../components/ui/AccessDenied';
import { Card, StatCard } from '../components/ui/Card';

// ─── Prescrições (Médico) ────────────────────────────────────────────────────

export function PrescricoesPage() {
  const { can } = useAuth();
  if (!can('prescricoes')) return <AccessDenied />;

  const { data, isLoading } = useQuery({ queryKey: ['prescricoes'], queryFn: prescricoesApi.listar });

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Prescrições</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: '1.25rem' }}>Acesso exclusivo — Médico</p>
      {isLoading ? <p>Carregando...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data?.prescricoes?.map((p, i) => (
            <Card key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontWeight: 600 }}>{p.paciente}</span>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Leito {p.leito}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                💊 {p.medicamento} — {p.posologia}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Evolução Clínica (Médico) ───────────────────────────────────────────────

export function EvolucaoPage() {
  const { can } = useAuth();
  if (!can('evolucao')) return <AccessDenied />;

  const { data, isLoading } = useQuery({ queryKey: ['evolucao'], queryFn: evolucaoApi.listar });

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Evolução Clínica</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: '1.25rem' }}>Acesso exclusivo — Médico</p>
      {isLoading ? <p>Carregando...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data?.registros?.map((r, i) => (
            <Card key={i}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{r.paciente} — Leito {r.leito}</div>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>📝 {r.evolucao}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Insumos (Enfermeiro) ─────────────────────────────────────────────────────

export function InsumosPage() {
  const { can } = useAuth();
  if (!can('insumos')) return <AccessDenied />;

  const { data, isLoading } = useQuery({ queryKey: ['insumos'], queryFn: insumosApi.listar });

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Insumos</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: '1.25rem' }}>Acesso exclusivo — Enfermeiro</p>
      {isLoading ? <p>Carregando...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data?.insumos?.map((item, i) => (
            <Card key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600 }}>📦 {item.item}</span>
                <span style={{
                  fontSize: 12, padding: '2px 8px', borderRadius: 20, fontWeight: 500,
                  background: item.alerta ? 'var(--color-danger-light)' : 'var(--color-success-light)',
                  color: item.alerta ? 'var(--color-danger)' : 'var(--color-success)',
                }}>
                  {item.alerta ? '⚠ Baixo' : '✓ Normal'}
                </span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4 }}>
                Estoque: {item.estoque} unid &nbsp;|&nbsp; Mínimo: {item.minimo} unid
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Assistência (Enfermeiro) ─────────────────────────────────────────────────

export function AssistenciaPage() {
  const { can } = useAuth();
  if (!can('assistencia')) return <AccessDenied />;

  const { data, isLoading } = useQuery({ queryKey: ['assistencia'], queryFn: assistenciaApi.listar });

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Assistência</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: '1.25rem' }}>Acesso exclusivo — Enfermeiro</p>
      {isLoading ? <p>Carregando...</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data?.registros?.map((r, i) => (
            <Card key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 500 }}>🩺 {r.acao}</span>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>⏰ {r.horario}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Supervisão (Coordenador) ─────────────────────────────────────────────────

export function SupervisaoPage() {
  const { can } = useAuth();
  if (!can('supervisao')) return <AccessDenied />;

  const { data, isLoading } = useQuery({ queryKey: ['supervisao'], queryFn: supervisaoApi.visaoGeral });

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Supervisão macro</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: '1.25rem' }}>
        Acesso remoto somente leitura — Coordenador
      </p>
      {isLoading ? <p>Carregando...</p> : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: '1.25rem' }}>
            <StatCard label="Leitos ocupados" value={`${data?.unidade?.ocupados} / ${data?.unidade?.totalLeitos}`} />
            <StatCard label="Alertas ativos" value={data?.unidade?.alertasAtivos} accent="var(--color-danger)" />
            <StatCard label="Equipe presente" value={data?.unidade?.equipePresenteCount} />
          </div>
          <Card>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>ℹ️ {data?.nota}</p>
          </Card>
        </>
      )}
    </div>
  );
}
