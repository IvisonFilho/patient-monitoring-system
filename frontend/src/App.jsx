import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './components/layout/AppLayout';
import LoginPage from './pages/LoginPage';
import PacientesPage from './pages/PacientesPage';
import MonitoramentoPage from './pages/MonitoramentoPage';
import LeitosPage from './pages/LeitosPage';
import {
  PrescricoesPage, EvolucaoPage,
  InsumosPage, AssistenciaPage, SupervisaoPage,
} from './pages/PerfilPages';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Navigate to="monitoramento" replace />} />
            <Route path="monitoramento" element={<MonitoramentoPage />} />
            <Route path="pacientes"   element={<PacientesPage />} />
            <Route path="leitos"      element={<LeitosPage />} />
            <Route path="prescricoes" element={<PrescricoesPage />} />
            <Route path="evolucao"    element={<EvolucaoPage />} />
            <Route path="insumos"     element={<InsumosPage />} />
            <Route path="assistencia" element={<AssistenciaPage />} />
            <Route path="supervisao"  element={<SupervisaoPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
