import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { pacientesApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';
import { Badge } from '../components/ui/Badge';
import { StatCard, Card } from '../components/ui/Card';

const FAIXA_TYPE = { LACTENTE: 'lactente', CRIANCA: 'crianca', ADOLESCENTE: 'adolescente' };

function PacienteForm({ onSave, onCancel, initial = {} }) {
  const [form, setForm] = useState({
    nomeCompleto: initial.nomeCompleto || '',
    numeroLeito: initial.numeroLeito || '',
    dataNascimento: initial.dataNascimento || '',
    observacoes: initial.observacoes || '',
  });

  function set(field, val) { setForm((f) => ({ ...f, [field]: val })); }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {[
        { label: 'Nome completo', field: 'nomeCompleto', type: 'text' },
        { label: 'Número do leito', field: 'numeroLeito', type: 'text' },
        { label: 'Data de nascimento', field: 'dataNascimento', type: 'date' },
      ].map(({ label, field, type }) => (
        <div key={field}>
          <label style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 }}>{label}</label>
          <input
            type={type}
            value={form[field]}
            onChange={(e) => set(field, e.target.value)}
            style={{ width: '100%', padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6 }}
          />
        </div>
      ))}
      <div>
        <label style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 }}>Observações</label>
        <textarea
          value={form.observacoes}
          onChange={(e) => set('observacoes', e.target.value)}
          rows={2}
          style={{ width: '100%', padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6, resize: 'vertical' }}
        />
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button onClick={onCancel} style={{ padding: '7px 14px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent' }}>
          Cancelar
        </button>
        <button
          onClick={() => onSave(form)}
          style={{ padding: '7px 14px', border: 'none', borderRadius: 6, background: 'var(--color-primary)', color: '#fff', fontWeight: 500 }}
        >
          Salvar
        </button>
      </div>
    </div>
  );
}

export default function PacientesPage() {
  const { can } = useAuth();
  const canWrite = can('prescricoes'); // médico
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);

  const { data: pacientes = [], isLoading } = useQuery({
    queryKey: ['pacientes'],
    queryFn: pacientesApi.listar,
  });

  const criar = useMutation({
    mutationFn: pacientesApi.criar,
    onSuccess: () => { qc.invalidateQueries(['pacientes']); setShowForm(false); },
  });

  const inativar = useMutation({
    mutationFn: pacientesApi.inativar,
    onSuccess: () => qc.invalidateQueries(['pacientes']),
  });

  const alertas = pacientes.filter((p) => p.faixaEtaria === 'LACTENTE').length;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>Pacientes internados</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>UTI Pediátrica — leitos ativos</p>
        </div>
        {canWrite && (
          <button
            onClick={() => setShowForm(true)}
            style={{ padding: '8px 14px', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 500 }}
          >
            + Novo paciente
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: '1.25rem' }}>
        <StatCard label="Total internados" value={pacientes.length} />
        <StatCard label="Lactentes" value={pacientes.filter(p => p.faixaEtaria === 'LACTENTE').length} />
        <StatCard label="Alertas" value={alertas} accent={alertas > 0 ? 'var(--color-danger)' : undefined} />
      </div>

      {/* Form modal */}
      {showForm && (
        <Card style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginBottom: 12, fontWeight: 600 }}>Novo paciente</h3>
          <PacienteForm
            onSave={(data) => criar.mutate(data)}
            onCancel={() => setShowForm(false)}
          />
        </Card>
      )}

      {/* Lista */}
      {isLoading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Carregando...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pacientes.map((p) => (
            <Card key={p.id}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600 }}>{p.nomeCompleto}</span>
                    <Badge type={FAIXA_TYPE[p.faixaEtaria]}>{p.faixaEtaria}</Badge>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'flex', gap: 12 }}>
                    <span>🛏 Leito {p.numeroLeito}</span>
                    <span>📅 Nasc. {p.dataNascimento}</span>
                  </div>
                  {p.observacoes && (
                    <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 6 }}>{p.observacoes}</p>
                  )}
                </div>
                {canWrite && (
                  <button
                    onClick={() => { if (confirm('Inativar paciente?')) inativar.mutate(p.id); }}
                    style={{ padding: '4px 10px', fontSize: 11, border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent', color: 'var(--color-danger)' }}
                  >
                    Inativar
                  </button>
                )}
              </div>
            </Card>
          ))}
          {pacientes.length === 0 && (
            <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem' }}>Nenhum paciente ativo.</p>
          )}
        </div>
      )}
    </div>
  );
}
