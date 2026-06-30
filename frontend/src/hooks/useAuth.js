import { useAuthStore } from '../store/authStore';

const PERFIL_ROLES = {
  MEDICO: ['monitoramento', 'pacientes', 'leitos', 'prescricoes', 'evolucao'],
  ENFERMEIRO: ['monitoramento', 'pacientes', 'leitos', 'insumos', 'assistencia'],
  COORDENADOR: ['monitoramento', 'pacientes', 'leitos', 'supervisao'],
};

export function useAuth() {
  const { token, user, login, logout } = useAuthStore();

  const perfil = user?.perfil;
  const can = (modulo) => PERFIL_ROLES[perfil]?.includes(modulo) ?? false;

  return { token, user, perfil, login, logout, can, isAuthenticated: !!token };
}
