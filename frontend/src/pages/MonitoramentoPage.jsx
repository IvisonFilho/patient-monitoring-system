import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { monitoramentoApi } from '../api/services';
import { Badge } from '../components/ui/Badge';
import { Card, StatCard } from '../components/ui/Card';

const ALARMES = {
  NORMAL: { label: 'Normal', tone: 0, volume: 0, interval: 0, color: 'var(--color-success)', bg: 'var(--color-success-light)' },
  SATURACAO: { label: 'Saturação Crítica', tone: 920, volume: 0.45, interval: 1100, color: 'var(--color-danger)', bg: 'var(--color-danger-light)' },
  CARDIACO: { label: 'Frequência Cardíaca', tone: 720, volume: 0.34, interval: 1450, color: 'var(--color-warning)', bg: 'var(--color-warning-light)' },
  TEMPERATURA: { label: 'Temperatura Limite', tone: 540, volume: 0.24, interval: 1900, color: 'var(--color-amber)', bg: 'var(--color-amber-light)' },
  EQUIPAMENTO: { label: 'Equipamento Offline', tone: 380, volume: 0.18, interval: 2600, color: 'var(--color-text-muted)', bg: 'var(--color-border)' },
};

const FAIXA_TYPE = { LACTENTE: 'lactente', CRIANCA: 'crianca', ADOLESCENTE: 'adolescente' };

function playTone(audioRef, tipoAlarme) {
  const config = ALARMES[tipoAlarme] || ALARMES.EQUIPAMENTO;
  if (!config.tone) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (!audioRef.current) {
    audioRef.current = new AudioContext();
  }

  const ctx = audioRef.current;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'square';
  oscillator.frequency.value = config.tone;
  gain.gain.value = config.volume;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.18);
}

function prioridadeAlarme(tipo) {
  return { SATURACAO: 1, CARDIACO: 2, TEMPERATURA: 3, EQUIPAMENTO: 4, NORMAL: 5 }[tipo] || 5;
}

export default function MonitoramentoPage() {
  const [somAtivo, setSomAtivo] = useState(false);
  const audioRef = useRef(null);

  const { data, isLoading } = useQuery({
    queryKey: ['monitoramento'],
    queryFn: monitoramentoApi.painel,
    refetchInterval: 8000,
  });

  const pacientes = data?.pacientes || [];
  const pacientesOrdenados = useMemo(
    () => [...pacientes].sort((a, b) => prioridadeAlarme(a.tipoAlarme) - prioridadeAlarme(b.tipoAlarme)),
    [pacientes],
  );
  const alertaPrincipal = pacientesOrdenados.find((p) => p.tipoAlarme && p.tipoAlarme !== 'NORMAL');

  useEffect(() => {
    if (!somAtivo || !alertaPrincipal) return undefined;
    const config = ALARMES[alertaPrincipal.tipoAlarme] || ALARMES.EQUIPAMENTO;
    playTone(audioRef, alertaPrincipal.tipoAlarme);
    const timer = window.setInterval(() => playTone(audioRef, alertaPrincipal.tipoAlarme), config.interval);
    return () => window.clearInterval(timer);
  }, [somAtivo, alertaPrincipal]);

  function toggleSom() {
    setSomAtivo((ativo) => !ativo);
    if (!somAtivo && alertaPrincipal) {
      playTone(audioRef, alertaPrincipal.tipoAlarme);
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#f3f4f6', letterSpacing: '-0.02em' }}>Painel Central de Monitoramento</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginTop: 4 }}>
            Telemetria de leitos, sinais vitais e alertas críticos da UTI Pediátrica.
          </p>
        </div>
        <button
          onClick={toggleSom}
          disabled={!alertaPrincipal}
          style={{
            padding: '8px 16px',
            border: '1px solid ' + (somAtivo ? 'var(--color-danger)' : 'var(--color-border)'),
            borderRadius: 8,
            background: somAtivo ? 'var(--color-danger-light)' : 'var(--color-surface)',
            color: somAtivo ? 'var(--color-danger)' : 'var(--color-text)',
            fontWeight: 600,
            opacity: alertaPrincipal ? 1 : 0.55,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {somAtivo ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
              <span>Silenciar Alarmes</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
              <span>Ativar Áudio</span>
            </>
          )}
        </button>
      </div>

      {isLoading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Carregando painel de telemetria...</p>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, marginBottom: '1.5rem' }}>
            <StatCard label="Pacientes Internados" value={data?.resumo?.totalPacientes ?? 0} />
            <StatCard label="Total de Leitos" value={data?.resumo?.totalLeitos ?? 0} />
            <StatCard label="Leitos Disponíveis" value={data?.resumo?.leitosLivres ?? 0} />
            <StatCard label="Alertas Ativos" value={data?.resumo?.alertasAtivos ?? 0} accent={data?.resumo?.alertasAtivos ? 'var(--color-danger)' : undefined} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {pacientesOrdenados.map((paciente) => {
              const alarme = ALARMES[paciente.tipoAlarme] || ALARMES.EQUIPAMENTO;
              const emAlerta = paciente.tipoAlarme && paciente.tipoAlarme !== 'NORMAL';
              return (
                <Card
                  key={paciente.id}
                  style={{
                    borderColor: emAlerta ? alarme.color : 'var(--color-border)',
                    boxShadow: emAlerta ? `0 0 8px ${alarme.color}20` : 'var(--shadow-sm)',
                    borderWidth: emAlerta ? '1.5px' : '1px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className={emAlerta ? "pulse-alert" : "pulse-normal"} style={{ marginTop: 1 }} />
                        <div style={{ fontWeight: 700, fontSize: 15, color: '#f3f4f6' }}>{paciente.nomeCompleto}</div>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2, marginLeft: 15 }}>Leito {paciente.numeroLeito}</div>
                    </div>
                    <Badge type={FAIXA_TYPE[paciente.faixaEtaria]}>{paciente.faixaEtaria}</Badge>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--color-border)' }}>
                      <div style={{ fontSize: 10, color: 'var(--color-text-faint)', fontWeight: 600, letterSpacing: '0.05em' }}>SpO2</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: paciente.saturacaoOxigenio < 93 ? 'var(--color-danger)' : 'var(--color-primary)' }}>
                        {paciente.saturacaoOxigenio ? `${paciente.saturacaoOxigenio}%` : '--'}
                      </div>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--color-border)' }}>
                      <div style={{ fontSize: 10, color: 'var(--color-text-faint)', fontWeight: 600, letterSpacing: '0.05em' }}>FC</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: paciente.tipoAlarme === 'CARDIACO' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                        {paciente.frequenciaCardiaca ? `${paciente.frequenciaCardiaca} bpm` : '--'}
                      </div>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--color-border)' }}>
                      <div style={{ fontSize: 10, color: 'var(--color-text-faint)', fontWeight: 600, letterSpacing: '0.05em' }}>TEMP</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: paciente.tipoAlarme === 'TEMPERATURA' ? 'var(--color-danger)' : 'var(--color-amber)' }}>
                        {paciente.temperatura ? `${paciente.temperatura}°C` : '--'}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    borderRadius: 'var(--radius-sm)',
                    padding: '8px 10px',
                    background: alarme.bg,
                    color: alarme.color,
                    fontSize: 12,
                    fontWeight: 700,
                  }}>
                    <span>{alarme.label}</span>
                    {emAlerta && (
                      <button
                        onClick={() => playTone(audioRef, paciente.tipoAlarme)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: alarme.color,
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: 4,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          cursor: 'pointer',
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        </svg>
                        <span>Testar</span>
                      </button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
