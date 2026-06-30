import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { leitosApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';
import { Badge } from '../components/ui/Badge';
import { Card, StatCard } from '../components/ui/Card';

const STATUS = ['DISPONIVEL', 'OCUPADO', 'MANUTENCAO', 'BLOQUEADO'];

const STATUS_LABEL = {
  DISPONIVEL: 'Disponivel',
  OCUPADO: 'Ocupado',
  MANUTENCAO: 'Manutencao',
  BLOQUEADO: 'Bloqueado',
};

function LeitoForm({ initial = {}, onSave, onCancel }) {
  const [form, setForm] = useState({
    numero: initial.numero || '',
    setor: initial.setor || 'UTI Pediatrica',
    status: initial.status || 'DISPONIVEL',
    observacoes: initial.observacoes || '',
  });

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 10 }}>
        <label style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
          Numero
          <input
            value={form.numero}
            onChange={(e) => set('numero', e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 3, padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6 }}
          />
        </label>
        <label style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
          Setor
          <input
            value={form.setor}
            onChange={(e) => set('setor', e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 3, padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6 }}
          />
        </label>
        <label style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
          Status
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 3, padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6 }}
          >
            {STATUS.map((status) => <option key={status} value={status}>{STATUS_LABEL[status]}</option>)}
          </select>
        </label>
      </div>
      <label style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
        Observacoes
        <textarea
          value={form.observacoes}
          onChange={(e) => set('observacoes', e.target.value)}
          rows={2}
          style={{ display: 'block', width: '100%', marginTop: 3, padding: '7px 10px', border: '1px solid var(--color-border)', borderRadius: 6, resize: 'vertical' }}
        />
      </label>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button onClick={onCancel} style={{ padding: '7px 14px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent' }}>
          Cancelar
        </button>
        <button onClick={() => onSave(form)} style={{ padding: '7px 14px', border: 'none', borderRadius: 6, background: 'var(--color-primary)', color: '#fff', fontWeight: 600 }}>
          Salvar
        </button>
      </div>
    </div>
  );
}

function statusBadge(status) {
  if (status === 'DISPONIVEL') return 'normal';
  if (status === 'OCUPADO') return 'alerta';
  return 'coordenador';
}

export default function LeitosPage() {
  const { perfil } = useAuth();
  const canWrite = perfil === 'MEDICO' || perfil === 'ENFERMEIRO';
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const { data: leitos = [], isLoading } = useQuery({
    queryKey: ['leitos'],
    queryFn: leitosApi.listar,
  });

  const salvar = useMutation({
    mutationFn: (data) => data.id ? leitosApi.atualizar(data.id, data) : leitosApi.criar(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['leitos'] });
      qc.invalidateQueries({ queryKey: ['monitoramento'] });
      setEditing(null);
      setShowForm(false);
    },
  });

  const inativar = useMutation({
    mutationFn: leitosApi.inativar,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['leitos'] });
      qc.invalidateQueries({ queryKey: ['monitoramento'] });
    },
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>CRUD de leitos</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>Cadastro operacional dos leitos da UTI pediatrica.</p>
        </div>
        {canWrite && (
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            style={{ padding: '8px 14px', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600 }}
          >
            Novo leito
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10, marginBottom: '1.25rem' }}>
        <StatCard label="Total" value={leitos.length} />
        <StatCard label="Disponiveis" value={leitos.filter((l) => l.status === 'DISPONIVEL').length} />
        <StatCard label="Ocupados" value={leitos.filter((l) => l.status === 'OCUPADO').length} />
        <StatCard label="Bloqueados/manut." value={leitos.filter((l) => l.status === 'BLOQUEADO' || l.status === 'MANUTENCAO').length} />
      </div>

      {(showForm || editing) && (
        <Card style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginBottom: 12, fontWeight: 700 }}>{editing ? 'Editar leito' : 'Novo leito'}</h3>
          <LeitoForm
            initial={editing || {}}
            onSave={(data) => salvar.mutate({ ...editing, ...data })}
            onCancel={() => { setEditing(null); setShowForm(false); }}
          />
        </Card>
      )}

      {isLoading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Carregando...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {leitos.map((leito) => (
            <Card key={leito.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>Leito {leito.numero}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{leito.setor}</div>
                </div>
                <Badge type={statusBadge(leito.status)}>{STATUS_LABEL[leito.status] || leito.status}</Badge>
              </div>
              {leito.observacoes && (
                <p style={{ color: 'var(--color-text-muted)', fontSize: 12, marginBottom: 10 }}>{leito.observacoes}</p>
              )}
              {canWrite && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => { setEditing(leito); setShowForm(false); }}
                    style={{ padding: '5px 10px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent', fontSize: 12 }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => { if (confirm('Inativar leito?')) inativar.mutate(leito.id); }}
                    style={{ padding: '5px 10px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent', color: 'var(--color-danger)', fontSize: 12 }}
                  >
                    Inativar
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
