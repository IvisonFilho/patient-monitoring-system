import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null, // { nomeCompleto, perfil }

      login: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),

      isAuthenticated: () => {
        // getter não reativo — use o estado diretamente nos componentes
      },
    }),
    { name: 'uti-auth' }
  )
);
