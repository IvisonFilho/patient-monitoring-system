# UTI Pediátrica — Monorepo
**DIM0518 · UFRN · 2026.1**

```
uti-monorepo/
├── backend/    → Spring Boot 3.2 (Java 17) — API REST + JWT
├── frontend/   → React 18 + Vite + Zustand + React Query
└── docs/       → diagramas e documentação
```

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|--------------|
| Java       | 17           |
| Node.js    | 18           |
| npm        | 9            |

---

## Como rodar (desenvolvimento)

Abra **dois terminais**:

### Terminal 1 — Backend
```bash
cd backend
./mvnw spring-boot:run
# Sobe em http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
```

### Terminal 2 — Frontend
```bash
cd frontend
npm install
npm run dev
# Sobe em http://localhost:5173
```

O Vite já faz proxy de `/api/*` → `localhost:8080`, sem precisar configurar CORS.

---

## Usuários de desenvolvimento

| Username       | Senha    | Perfil       | Acessa                          |
|----------------|----------|--------------|---------------------------------|
| dr.lucas       | senha123 | MEDICO       | Pacientes, Prescrições, Evolução|
| enf.carla      | senha123 | ENFERMEIRO   | Pacientes, Insumos, Assistência |
| coord.renata   | senha123 | COORDENADOR  | Pacientes, Supervisão           |

---

## Estrutura do frontend

```
frontend/src/
├── api/
│   ├── client.js        ← Axios + interceptors JWT
│   └── services.js      ← funções por domínio
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx  ← rota protegida + Outlet
│   │   └── Sidebar.jsx    ← nav com bloqueio por perfil
│   └── ui/
│       ├── Badge.jsx
│       ├── Card.jsx
│       └── AccessDenied.jsx
├── hooks/
│   └── useAuth.js       ← perfil + can(modulo)
├── pages/
│   ├── LoginPage.jsx
│   ├── PacientesPage.jsx
│   └── PerfilPages.jsx  ← Prescrições, Evolução, Insumos, etc.
├── store/
│   └── authStore.js     ← Zustand (token persistido no localStorage)
└── App.jsx              ← React Router + QueryClientProvider
```
