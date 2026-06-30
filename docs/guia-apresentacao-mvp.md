# Guia da apresentacao do MVP

Projeto: Sistema de Monitoramento de Pacientes - UTI Pediatrica  
Disciplina: Planejamento e Gerenciamento de Projetos  
Data sugerida: 30/06/2026

## Objetivo da apresentacao

Mostrar que o MVP evoluiu em 3 sprints, apresentar as telas implementadas, explicar o feedback do PO/cliente, destacar as principais cerimonias Scrum e fechar com as licoes aprendidas do projeto.

## Roteiro sugerido de slides

### Slide 1 - Abertura

Titulo: Sistema de Monitoramento de Pacientes - UTI Pediatrica

Fala sugerida:

> Nosso MVP busca apoiar uma UTI pediatrica no acompanhamento rapido de pacientes, leitos e alarmes clinicos. O foco nao foi construir um sistema hospitalar completo, mas entregar um fluxo minimo funcional para monitoramento, controle de acesso e resposta visual/sonora a situacoes criticas.

### Slide 2 - Problema e proposta do MVP

Pontos:

- Problema: profissionais precisam visualizar rapidamente pacientes, leitos e situacoes criticas.
- Risco principal: alertas iguais para situacoes diferentes podem atrasar a percepcao da gravidade.
- Solucao do MVP: dashboard central, CRUD de pacientes, CRUD de leitos, controle de acesso e alarmes diferenciados.

Fala sugerida:

> A ideia do MVP foi transformar dados de pacientes e leitos em uma visualizacao simples para tomada de decisao. O sistema destaca saturacao baixa, tipo de alarme, ocupacao dos leitos e permite atualizar informacoes clinicas basicas.

### Slide 3 - Demonstracao das telas

Ordem recomendada da demo:

1. Login com um usuario de desenvolvimento.
2. Dashboard de monitoramento.
3. Ativar som e testar alarmes por tipo.
4. CRUD de pacientes: criar/editar paciente, sinais vitais e tipo de alarme.
5. CRUD de leitos: criar/editar/inativar leito.
6. Mostrar restricao por perfil no menu.

Usuarios de demo:

- Medico: `dr.lucas` / `senha123`
- Enfermeiro: `enf.carla` / `senha123`
- Coordenador: `coord.renata` / `senha123`

### Slide 4 - Sprint 1: infraestrutura tecnica e acesso

Entrega:

- Backend Spring Boot com API REST.
- Frontend React/Vite.
- Autenticacao com JWT.
- Perfis de acesso: medico, enfermeiro e coordenador.
- Estrutura inicial das telas.

Cerimonias:

- Sprint Planning: definicao das tecnologias, organizacao do Trello, separacao das tarefas e alinhamento dos artefatos no Discord.
- Sprint Review: apresentacao do primeiro fluxo funcional, principalmente login, estrutura visual e controle de acesso.
- Sprint Retrospective: identificacao de dificuldades no entendimento dos requisitos e necessidade de organizar melhor o backlog.

Fala para "encher" um pouco:

> Na primeira sprint, o maior ganho foi reduzir incerteza tecnica. A equipe ainda estava entendendo o dominio, entao a planning teve um peso maior na escolha da arquitetura e na distribuicao das tarefas. Na review, mesmo que a funcionalidade ainda estivesse inicial, ja foi possivel validar se o caminho visual e tecnico fazia sentido. Na retrospectiva, percebemos que os requisitos precisavam ser mais bem refinados antes de partir para funcionalidades mais clinicas.

### Slide 5 - Sprint 2: dashboard e saturacao

Entrega:

- Dashboard central de monitoramento.
- Cards de pacientes/leitos.
- Destaque visual para saturacao baixa.
- Consolidacao do fluxo de monitoramento.

Cerimonias:

- Sprint Planning: priorizacao do dashboard e revisao da documentacao, porque surgiram inconsistencias nos requisitos.
- Sprint Review: validacao do painel como tela principal do MVP e discussao sobre o que deveria aparecer primeiro para o profissional.
- Sprint Retrospective: reconhecimento de atrasos e ajuste da organizacao para a Sprint 3.

Fala sugerida:

> A Sprint 2 foi importante porque aproximou o projeto da necessidade real do usuario: ver rapidamente onde existe risco. Tambem foi uma sprint de revisao, porque a equipe percebeu que nao adiantava apenas codar; era preciso alinhar melhor os requisitos e o que seria realmente demonstravel no MVP.

### Slide 6 - Sprint 3: alertas, leitos, pacientes e apresentacao

Entrega:

- Alarmes visuais por tipo.
- Alarmes sonoros com volume e frequencia diferentes.
- CRUD de pacientes com sinais vitais e tipo de alarme.
- CRUD de leitos.
- Ajustes para apresentacao final.

Cerimonias:

- Sprint Planning: divisao das tarefas finais, priorizando o modulo de alertas, CRUDs e preparacao da apresentacao.
- Sprint Review: demonstracao do MVP com o fluxo completo: login, dashboard, alarmes, pacientes e leitos.
- Sprint Retrospective: avaliacao do que funcionou, do que atrasou e do que ficaria como melhoria futura.

Ponto da dinamica do chapeu:

> Durante a primeira dinamica do chapeu, a equipe discutiu que os alertas nao deveriam ser todos iguais. A sugestao foi que volume e frequencia do alarme fossem diferentes para cada tipo de situacao. Essa ideia entrou na Sprint 3: saturacao critica usa um som mais frequente e forte; temperatura tem um alerta intermediario; equipamento tem um alerta mais discreto. Assim, o profissional consegue perceber gravidade sem depender apenas de ler a tela.

### Slide 7 - Feedback do PO/cliente

Se houve feedback formal, preencher com o nome da pessoa. Se nao houve, apresentar como feedback validado durante as conversas de sala.

Pontos para falar:

- O PO/cliente reforcou que o dashboard deveria priorizar a identificacao rapida de risco.
- Foi destacada a importancia de diferenciar alarmes para nao gerar confusao no ambiente de UTI.
- O CRUD de pacientes e leitos foi visto como necessario para manter o painel atualizado.
- O acesso por perfil foi mantido para separar responsabilidades.

Fala sugerida:

> O feedback principal foi que o sistema precisava comunicar prioridade. Nao bastava listar pacientes; era necessario deixar claro qual leito precisava de atencao, qual parametro estava alterado e que tipo de alarme estava ocorrendo. A partir disso, ajustamos o MVP para destacar saturacao, tipo de alarme e status dos leitos.

### Slide 8 - Principais licoes aprendidas

Pontos:

- Requisitos precisam ser refinados continuamente.
- MVP nao e produto completo; e a menor versao demonstravel que valida valor.
- Cerimonias Scrum ajudam mesmo quando acontecem de forma informal.
- Trello e reunioes presenciais ajudaram a visualizar atrasos e prioridades.
- Feedback cedo evita implementar algo que nao resolve a dor principal.
- Em sistemas criticos, interface e prioridade visual importam muito.
- Integracao backend/frontend deve ser testada antes da apresentacao.

Fala sugerida:

> A principal licao foi que planejamento e execucao precisam andar juntos. Algumas decisoes mudaram durante o projeto, principalmente nos alertas, e isso mostrou a importancia de ciclos curtos. Tambem aprendemos que a apresentacao do MVP precisa mostrar valor de forma objetiva: uma pessoa olhando a tela deve entender rapidamente o que o sistema resolve.

### Slide 9 - Melhorias futuras

Pontos:

- Integrar sinais vitais reais por dispositivo ou simulador.
- Historico de alarmes.
- Confirmacao/atendimento de alerta.
- Notificacoes por perfil.
- Testes automatizados.
- Melhor responsividade mobile/tablet.
- Auditoria de alteracoes em pacientes e leitos.

### Slide 10 - Encerramento

Fala curta:

> Como resultado, entregamos um MVP funcional com controle de acesso, monitoramento central, CRUD de pacientes, CRUD de leitos e alarmes visuais/sonoros diferenciados. O projeto tambem mostrou a importancia das cerimonias de planejamento, revisao e retrospectiva para corrigir rota e transformar feedback em incremento de produto.

## Checklist para a demo ao vivo

- Rodar backend em `http://localhost:8080`.
- Rodar frontend em `http://localhost:5173`.
- Fazer login com `dr.lucas` para demonstrar CRUD de pacientes.
- Mostrar dashboard antes e depois de editar um tipo de alarme.
- Clicar em `Ativar som` ou `Testar som` no dashboard.
- Mostrar CRUD de leitos.
- Fazer login rapido como coordenador para mostrar acesso mais macro.

## Observacao sobre as cerimonias

As cerimonias podem ser apresentadas como adaptadas ao contexto da disciplina. A equipe tinha papeis definidos, mas parte das cerimonias aconteceu de forma informal em sala, com Trello e Discord como apoio. Isso nao precisa ser tratado como falha: pode ser apresentado como uma adaptacao do Scrum ao contexto academico, com foco em planejamento, acompanhamento e melhoria continua.
