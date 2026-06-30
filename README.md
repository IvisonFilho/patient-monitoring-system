# UTI Pediátrica — Monorepo
**DIM0518 · UFRN · 2026.1**

```
uti-monorepo/
├── backend/    → Spring Boot 3.2 (Java 17) — API REST + JWT
├── frontend/   → React 19 + Vite + Zustand + React Query (Interface Premium Dark Mode)
└── docs/       → diagramas e documentação
```

---

## 🎨 Novidades da Interface (Modo Escuro Premium)

O front-end do sistema foi totalmente reformulado para oferecer uma experiência profissional inspirada em centrais de telemetria médica e painéis clínicos reais. As melhorias incluem:

* **Modo Escuro Clínico (Dark Mode):** Paleta de cores baseada em tons profundos de azul/cinza (`#070a12`), minimizando a fadiga visual do profissional de saúde em turnos noturnos.
* **Tipografia Moderna:** Interface configurada com a fonte **Plus Jakarta Sans** (Google Fonts) para máxima clareza e visual premium.
* **Micro-animações de Telemetria:** Indicadores visuais de batimento/sinal pulsante (verde para paciente estável e vermelho oscilante para alertas ativos).
* **Vitas de Telemetria Coloridos:** Exibição de sinais vitais organizados em sub-painéis individuais com as cores de telemetria padrão (SpO2 em ciano brilhante, FC em verde menta, Temperatura em laranja).
* **Ícones Vetoriais (SVG):** Navegação redesenhada com ícones em vetor dinâmicos substituindo siglas estáticas, além de logotipo em formato de curva ECG.
* **Formulários Escuros Calibrados:** Caixas de entrada (input, select, textarea) e botões estilizados de forma consistente para manter contraste e acessibilidade.
* **Badges Translúcidos:** Emblemas de status e faixa etária com cores translúcidas de opacidade suave, proporcionando melhor integração visual.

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
│   │   └── Sidebar.jsx    ← nav com ícones SVG e bloqueio por perfil
│   └── ui/
│       ├── Badge.jsx      ← badges com cores translúcidas dark
│       ├── Card.jsx       ← cards estilizados com transições suaves
│       └── AccessDenied.jsx
├── hooks/
│   └── useAuth.js       ← perfil + can(modulo)
├── pages/
│   ├── LoginPage.jsx    ← login premium com glow radial e logo ECG
│   ├── PacientesPage.jsx
│   └── PerfilPages.jsx  ← Prescrições, Evolução, Insumos, etc.
├── store/
│   └── authStore.js     ← Zustand (token persistido no localStorage)
└── App.jsx              ← React Router + QueryClientProvider
```
