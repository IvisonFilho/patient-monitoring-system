import api from './client';

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (username, senha) =>
    api.post('/api/auth/login', { username, senha }).then((r) => r.data),
};

// ─── Pacientes ───────────────────────────────────────────────────────────────
export const pacientesApi = {
  listar: () => api.get('/api/pacientes').then((r) => r.data),
  buscar: (id) => api.get(`/api/pacientes/${id}`).then((r) => r.data),
  criar: (data) => api.post('/api/pacientes', data).then((r) => r.data),
  atualizar: (id, data) => api.put(`/api/pacientes/${id}`, data).then((r) => r.data),
  inativar: (id) => api.delete(`/api/pacientes/${id}`),
};

export const leitosApi = {
  listar: () => api.get('/api/leitos').then((r) => r.data),
  buscar: (id) => api.get(`/api/leitos/${id}`).then((r) => r.data),
  criar: (data) => api.post('/api/leitos', data).then((r) => r.data),
  atualizar: (id, data) => api.put(`/api/leitos/${id}`, data).then((r) => r.data),
  inativar: (id) => api.delete(`/api/leitos/${id}`),
};

export const monitoramentoApi = {
  painel: () => api.get('/api/monitoramento').then((r) => r.data),
};

// ─── Médico ──────────────────────────────────────────────────────────────────
export const prescricoesApi = {
  listar: () => api.get('/api/prescricoes').then((r) => r.data),
};

export const evolucaoApi = {
  listar: () => api.get('/api/evolucao').then((r) => r.data),
};

// ─── Enfermeiro ──────────────────────────────────────────────────────────────
export const insumosApi = {
  listar: () => api.get('/api/insumos').then((r) => r.data),
};

export const assistenciaApi = {
  listar: () => api.get('/api/assistencia').then((r) => r.data),
};

// ─── Coordenador ─────────────────────────────────────────────────────────────
export const supervisaoApi = {
  visaoGeral: () => api.get('/api/supervisao').then((r) => r.data),
};
