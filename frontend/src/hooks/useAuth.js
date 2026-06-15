import { useAuthStore } from '../store/authStore';

const PERFIL_ROLES = {
  MEDICO: ['pacientes', 'prescricoes', 'evolucao'],
  ENFERMEIRO: ['pacientes', 'insumos', 'assistencia'],
  COORDENADOR: ['pacientes', 'supervisao'],
};

export function useAuth() {
  const { token, user, login, logout } = useAuthStore();

  const perfil = user?.perfil;
  const can = (modulo) => PERFIL_ROLES[perfil]?.includes(modulo) ?? false;

  return { token, user, perfil, login, logout, can, isAuthenticated: !!token };
}
