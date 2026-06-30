import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { pacientesApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';
import { Badge } from '../components/ui/Badge';
import { StatCard, Card } from '../components/ui/Card';

const FAIXA_TYPE = { LACTENTE: 'lactente', CRIANCA: 'crianca', ADOLESCENTE: 'adolescente' };
const ALARMES = ['NORMAL', 'SATURACAO', 'CARDIACO', 'TEMPERATURA', 'EQUIPAMENTO'];

const ALARME_LABEL = {
  NORMAL: 'Normal',
  SATURACAO: 'Saturacao',
  CARDIACO: 'Cardiaco',
  TEMPERATURA: 'Temperatura',
  EQUIPAMENTO: 'Equipamento',
};

function numberOrNull(value) {
  return value === '' || value === null || value === undefined ? null : Number(value);
}

function PacienteForm({ onSave, onCancel, initial = {} }) {
  const [form, setForm] = useState({
    nomeCompleto: initial.nomeCompleto || '',
    numeroLeito: initial.numeroLeito || '',
    dataNascimento: initial.dataNascimento || '',
    observacoes: initial.observacoes || '',
    saturacaoOxigenio: initial.saturacaoOxigenio ?? '',
    frequenciaCardiaca: initial.frequenciaCardiaca ?? '',
    temperatura: initial.temperatura ?? '',
    tipoAlarme: initial.tipoAlarme || 'NORMAL',
  });

  function set(field, val) {
    setForm((f) => ({ ...f, [field]: val }));
  }

  function submit() {
    onSave({
      ...form,
      saturacaoOxigenio: numberOrNull(form.saturacaoOxigenio),
      frequenciaCardiaca: numberOrNull(form.frequenciaCardiaca),
      temperatura: numberOrNull(form.temperatura),
    });
  }

  const inputStyle = {
    width: '100%',
    padding: '7px 10px',
    border: '1px solid var(--color-border)',
    borderRadius: 6,
    background: 'var(--color-bg)',
    color: 'var(--color-text)',
    outline: 'none',
  };
  const labelStyle = { fontSize: 11, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.8fr 1fr', gap: 10 }}>
        <div>
          <label style={labelStyle}>Nome completo</label>
          <input type="text" value={form.nomeCompleto} onChange={(e) => set('nomeCompleto', e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Leito</label>
          <input type="text" value={form.numeroLeito} onChange={(e) => set('numeroLeito', e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Data de nascimento</label>
          <input type="date" value={form.dataNascimento} onChange={(e) => set('dataNascimento', e.target.value)} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        <div>
          <label style={labelStyle}>SpO2 (%)</label>
          <input type="number" value={form.saturacaoOxigenio} onChange={(e) => set('saturacaoOxigenio', e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>FC</label>
          <input type="number" value={form.frequenciaCardiaca} onChange={(e) => set('frequenciaCardiaca', e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Temperatura</label>
          <input type="number" step="0.1" value={form.temperatura} onChange={(e) => set('temperatura', e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Tipo de alarme</label>
          <select value={form.tipoAlarme} onChange={(e) => set('tipoAlarme', e.target.value)} style={inputStyle}>
            {ALARMES.map((tipo) => <option key={tipo} value={tipo}>{ALARME_LABEL[tipo]}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label style={labelStyle}>Observações</label>
        <textarea
          value={form.observacoes}
          onChange={(e) => set('observacoes', e.target.value)}
          rows={2}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button onClick={onCancel} style={{ padding: '7px 14px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'transparent', color: 'var(--color-text-muted)' }}>
          Cancelar
        </button>
        <button
          onClick={submit}
          style={{ padding: '7px 14px', border: 'none', borderRadius: 6, background: 'var(--color-primary)', color: '#070a12', fontWeight: 700 }}
        >
          Salvar
        </button>
      </div>
    </div>
  );
}

export default function PacientesPage() {
  const { can } = useAuth();
  const canWrite = can('prescricoes');
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const { data: pacientes = [], isLoading } = useQuery({
    queryKey: ['pacientes'],
    queryFn: pacientesApi.listar,
  });

  const salvar = useMutation({
    mutationFn: (data) => data.id ? pacientesApi.atualizar(data.id, data) : pacientesApi.criar(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['pacientes'] });
      qc.invalidateQueries({ queryKey: ['monitoramento'] });
      setShowForm(false);
      setEditing(null);
    },
  });

  const inativar = useMutation({
    mutationFn: pacientesApi.inativar,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['pacientes'] });
      qc.invalidateQueries({ queryKey: ['monitoramento'] });
    },
  });

  const alertas = pacientes.filter((p) => p.tipoAlarme && p.tipoAlarme !== 'NORMAL').length;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>CRUD de pacientes</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>Cadastro, sinais vitais e classificacao de alarmes.</p>
        </div>
        {canWrite && (
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            style={{ padding: '8px 14px', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600 }}
          >
            Novo paciente
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10, marginBottom: '1.25rem' }}>
        <StatCard label="Total internados" value={pacientes.length} />
        <StatCard label="Lactentes" value={pacientes.filter((p) => p.faixaEtaria === 'LACTENTE').length} />
        <StatCard label="Saturacao baixa" value={pacientes.filter((p) => Number(p.saturacaoOxigenio) < 93).length} />
        <StatCard label="Alertas" value={alertas} accent={alertas > 0 ? 'var(--color-danger)' : undefined} />
      </div>

      {(showForm || editing) && (
        <Card style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginBottom: 12, fontWeight: 700 }}>{editing ? 'Editar paciente' : 'Novo paciente'}</h3>
          <PacienteForm
            initial={editing || {}}
            onSave={(data) => salvar.mutate({ ...editing, ...data })}
            onCancel={() => { setShowForm(false); setEditing(null); }}
          />
        </Card>
      )}

      {isLoading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Carregando...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pacientes.map((p) => (
            <Card key={p.id}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700 }}>{p.nomeCompleto}</span>
                    <Badge type={FAIXA_TYPE[p.faixaEtaria]}>{p.faixaEtaria}</Badge>
                    <Badge type={p.tipoAlarme === 'NORMAL' ? 'normal' : 'alerta'}>{ALARME_LABEL[p.tipoAlarme] || p.tipoAlarme}</Badge>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <span>Leito {p.numeroLeito}</span>
                    <span>Nasc. {p.dataNascimento}</span>
                    <span>SpO2 {p.saturacaoOxigenio ?? '--'}%</span>
                    <span>FC {p.frequenciaCardiaca ?? '--'}</span>
                    <span>Temp. {p.temperatura ?? '--'} C</span>
                  </div>
                  {p.observacoes && (
                    <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 6 }}>{p.observacoes}</p>
                  )}
                </div>
                {canWrite && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => { setEditing(p); setShowForm(false); }}
                      style={{ padding: '4px 10px', fontSize: 11, border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-bg)', color: 'var(--color-text-muted)' }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => { if (confirm('Inativar paciente?')) inativar.mutate(p.id); }}
                      style={{ padding: '4px 10px', fontSize: 11, border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-bg)', color: 'var(--color-danger)' }}
                    >
                      Inativar
                    </button>
                  </div>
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
