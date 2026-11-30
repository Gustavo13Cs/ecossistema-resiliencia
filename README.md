<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/safemove-logo-teal.png">
    <img src="docs/assets/brand/safemove-logo-light.png" alt="SafeMove — Fisioterapia · Nutrição · Personal" width="420">
  </picture>
</p>

# SafeMove

**Plataforma profissional de saúde, nutrição, treinamento e reabilitação, em um só lugar.**

O SafeMove é um SaaS **professional-first** para **Fisioterapeutas, Nutricionistas e Personal Trainers** conduzirem atendimentos, prescrições, evoluções clínicas e gestão de carteira em um workspace dedicado à sua área de atuação, sobre uma base privada e isolada de prontuários `Client`.

[Acessar a aplicação](https://ecossistema-resiliencia.vercel.app/) ·
[Reportar um problema](https://github.com/Gustavo13Cs/ecossistema-resiliencia/issues)

---

## Visão do produto

Na rotina de consultório e atendimento individualizado, informações clínicas acabam dispersas entre agendas, planilhas, documentos avulsos e arquivos de texto. O SafeMove reúne todo o fluxo de trabalho ao redor do prontuário único `Client`: cada conta profissional escolhe sua atuação no cadastro (`PHYSIO`, `NUTRITIONIST` ou `PERSONAL`) e acessa exclusivamente as ferramentas, a navegação e a terminologia da sua especialidade (`Pacientes`, `Clientes` ou `Alunos`).

Toda a jornada clínica, documental e gerencial — da triagem e avaliação física até prescrições, evolução longitudinal, geração de PDFs A4 e relatórios de gestão — está integralmente integrada ao modelo `Client`, com isolamento garantido tanto na camada da API quanto por Row-Level Security (RLS) no PostgreSQL.

---

## O produto em imagens

As capturas abaixo ilustram áreas da aplicação em uso. A captura da central de exames foi anonimizada para esta documentação.

<p align="center">
  <img src="docs/assets/readme/agenda.jpeg" alt="Agenda profissional com calendário mensal e filtros" width="48%">
  <img src="docs/assets/readme/nutrition-plan.jpeg" alt="Plano alimentar com metas de energia, macros e análise de nutrientes" width="48%">
</p>
<p align="center"><sub><b>Agenda profissional</b> · <b>Plano alimentar e análise nutricional</b></sub></p>

<p align="center">
  <img src="docs/assets/readme/plan-templates.jpeg" alt="Biblioteca de modelos reutilizáveis de planos alimentares" width="48%">
  <img src="docs/assets/readme/management-reports.jpeg" alt="Relatórios e indicadores de gestão da carteira profissional" width="48%">
</p>
<p align="center"><sub><b>Modelos de planos alimentares</b> · <b>Relatórios e métricas de gestão</b></sub></p>

<p align="center">
  <img src="docs/assets/readme/lab-exams-anonymized.jpeg" alt="Central de exames laboratoriais, com dados clínicos anonimizados" width="72%">
</p>
<p align="center"><sub><b>Acompanhamento de exames laboratoriais</b></sub></p>

---

## Funcionalidades por área de atuação

### Núcleo profissional compartilhado

- **Diretório e prontuário `Client` (`/clientes`, `/clientes/novo`, `/clientes/[id]`, `/clientes/[id]/visao-360`):** cadastro orientado à profissão, busca rápida no cabeçalho, edição cadastral, anamneses, notas de consulta e ciclo completo de arquivamento e restauração (com bloqueio transacional de novas prescrições e evoluções em prontuários arquivados).
- **Agenda profissional (`/agenda`):** calendário em visualizações diária, semanal e mensal vinculado diretamente ao `Client`, com detecção de conflitos de horário, ciclo de vida auditável de atendimentos e integração com evoluções clínicas.
- **Dashboard dedicado por especialidade (`/home`):** indicadores operacionais, pendências do dia e ações rápidas adaptadas ao perfil autenticado.

### Fisioterapia (`PHYSIO`)

- **Workspace e prontuário fisioterapêutico:** painel operacional (`PhysioDashboard`) com atendimentos do dia, sessões sem evolução, alertas de piora de dor, reavaliações pendentes e pacotes próximos do vencimento, além do prontuário dedicado (`PhysioClientRecord`) com curva longitudinal de dor (EVA) e evolução de amplitude de movimento (ADM).
- **Exame físico estruturado e escalas funcionais (`/avaliacoes`):** mapa corporal de dor interativo em SVG, goniometria bilateral com alerta automático de assimetria, força muscular na escala MRC (`0–5`), testes ortopédicos especiais por região e escalas funcionais padronizadas com cálculo automático (`PSFS`, `Oswestry`, `NDI`, `LEFS`, `SPADI` e `TUG`).
- **Planos de reabilitação e cartilha domiciliar (`/reabilitacao`, `/clientes/[id]/nova-reabilitacao`, `/modelos-reabilitacao`, `/biblioteca-reabilitacao`):** planos organizados por fases com critérios de progressão, parâmetros estruturados de eletrotermofototerapia, central com protocolos curados SafeMove e modelos próprios, catálogo ilustrado de exercícios e **gerador de Cartilha Visual de Exercícios para Casa em PDF A4** (com filtragem estrita de privacidade no modo domiciliar).
- **Evolução, pacotes e documentos COFFITO (`/evolucao`, `/pacotes`, `/documentos-fisio`, `/relatorios`):** registro de evoluções por sessão vinculadas à agenda, gestão de pacotes de sessões com contagem de faltas/cancelamentos, **Documentos Prontos em PDF A4 padrão COFFITO** (Declaração de Comparecimento, Atestado Cinético-Funcional com toggle de privacidade de diagnóstico/CID, Relatório Médico/Convênio e Alta Fisioterapêutica comparativa Inicial vs. Alta) e relatórios gerenciais exportáveis em CSV/PDF.

### Nutrição (`NUTRITIONIST`)

- **Avaliação, cálculo energético e evolução (`/avaliacoes`, `/clientes/[id]/calculo-energetico`, `/evolucao`, `/clientes/[id]/nova-anamnese`):** anamneses nutricionais, cálculos energéticos/metabólicos, avaliações físicas e acompanhamento longitudinal antropométrico.
- **Planos alimentares, suplementação e receitas (`/dietas`, `/clientes/[id]/nova-dieta`, `/clientes/[id]/nova-suplementacao`, `/alimentos`, `/receitas`, `/modelos-planos`):** prescrição detalhada com metas de energia, macronutrientes e micronutrientes, prescrição de suplementos, banco de alimentos, banco privado de receitas versionadas com cálculo por porção e restrições, e central de modelos de planos alimentares com templates curados SafeMove e auto-scaling.
- **Metas, retornos, exames e relatórios (`/metas`, `/retornos`, `/exames`, `/clientes/[id]/exames`, `/relatorios`):** metas clínicas persistidas, análise de cadência e retornos, central de pedidos e resultados laboratoriais com **PDF A4 de requisição e laudo consolidado**, **PDFs A4 de Plano Alimentar e Lista de Compras**, e relatórios gerenciais executivos (retenção, adesão, crescimento e exportação CSV/PDF).

### Treinamento / Personal Trainer (`PERSONAL`)

- **Workspace e prontuário de treinamento:** painel operacional (`TrainingReadService`) com alunos ativos, alunos sem treino vigente, atendimentos do dia e alertas automáticos.
- **Prescrição avançada, rascunhos e periodização (`/treinos`, `/clientes/[id]/novo-treino`, `/clientes/[id]/rascunhos/[draftId]`, `/clientes/[id]/treinos/[workoutId]`):** divisões (`splits`), carga, esforço (`RIR`, `RPE`, `%`), cadência (`tempo`), métodos avançados, monitor de volume semanal por grupamento muscular, periodização por semanas e deload, rascunhos transacionais com controle de concorrência e revisões históricas imutáveis.
- **Biblioteca visual, anamnese e modelos (`/exercicios`, `/modelos-treinos`):** catálogo SafeMove com 148 exercícios (incluindo ilustrações anatômicas licenciadas e cadastro próprio com links de vídeo), anamnese de treino / `PAR-Q+`, mapeamento de ambiente e equipamentos, e central de modelos de treino com cópia profunda e aplicação direta ao aluno.
- **Impressão e acompanhamento (`/evolucao`, `/retornos`):** **gerador de PDF A4 tipográfico** (Ficha de Academia e Planilha do Bloco), evolução longitudinal, retornos e alertas automáticos de acompanhamento.

---

## Tecnologias

| Camada | Stack |
| --- | --- |
| Aplicação web | Next.js 16 (App Router, `output: standalone`, `next/image` AVIF/WebP), React 19, TypeScript (`strict`) |
| Interface e formulários | Tailwind CSS 4, Radix UI, Lucide Icons, React Hook Form, Zod |
| Estado e cache | TanStack Query v5, Context API |
| Backend API | NestJS 11, TypeScript (`strict`), `class-validator`, `class-transformer` |
| Banco e ORM | PostgreSQL 16 (Row-Level Security e papéis segregados), Prisma 7.10 |
| Autenticação e segurança | JWT + Refresh opaco em cookies `HttpOnly`, Passport, proteção CSRF, CSP por nonce |
| Testes e qualidade | Jest (API unitários e E2E), Vitest + Testing Library (Web), Cypress (E2E navegador), ESLint |

---

## Estrutura do repositório

```text
.
├── api/                              # Backend NestJS e persistência
│   ├── src/
│   │   ├── main.ts                   # Bootstrap, CORS e validação global
│   │   ├── app.module.ts             # Módulo raiz da API
│   │   ├── common/
│   │   │   ├── client-access/        # Resolução e ownership do prontuário Client
│   │   │   ├── clinical-context/     # Interceptor de sessão transacional (RLS) e validador de resposta
│   │   │   ├── decorators/           # Rotas públicas e papéis profissionais
│   │   │   ├── guards/               # JwtAuthGuard, RolesGuard e ClientAccessGuard
│   │   │   ├── observability/        # Logs seguros e correlação técnica
│   │   │   ├── pagination/           # Paginação padronizada por cursor/página
│   │   │   ├── policies/             # Regras de domínio por especialidade
│   │   │   ├── security/             # Proteções compartilhadas e sanitização
│   │   │   ├── strategies/           # Estratégias Passport/JWT
│   │   │   └── types/                # Tipos compartilhados da API
│   │   ├── infra/
│   │   │   ├── database/             # PrismaService, clientes segregados (clinical/auth/jobs) e RLS
│   │   │   └── runtime/              # Configuração e checagens de ambiente/runtime
│   │   └── modules/                  # Domínios da aplicação (18 módulos)
│   │       ├── alerts/               # Alertas automáticos e jobs agendados
│   │       ├── anamneses/            # Fichas de anamnese clínica e PAR-Q+
│   │       ├── appointments/         # Agenda, atendimentos e conflitos
│   │       ├── assessments/          # Avaliações físicas
│   │       ├── auth/                 # Cadastro, login, sessões e refresh rotativo
│   │       ├── client-goals/         # Metas clínicas persistidas por Client
│   │       ├── clients/              # Prontuários Client e ciclo de vida
│   │       ├── consultation-notes/   # Notas de consulta
│   │       ├── diet-plans/           # Planos alimentares e modelos curados/privados
│   │       ├── foods/                # Catálogo de alimentos e dados nutricionais
│   │       ├── lab-exams/            # Exames e marcadores laboratoriais
│   │       ├── lab-orders/           # Pedidos e protocolos laboratoriais
│   │       ├── physio-assessments/   # Avaliações fisioterapêuticas estruturadas
│   │       ├── recipes/              # Receitas privadas versionadas
│   │       ├── rehab-plans/          # Planos de reabilitação, escalas, evoluções, pacotes e altas
│   │       ├── supplements/          # Prescrições de suplementos
│   │       ├── users/                # Perfis profissionais
│   │       └── workouts/             # Planos de treino, rascunhos, revisões, modelos e exercícios
│   ├── prisma/
│   │   ├── migrations/               # Histórico versionado do banco (com RLS e policies)
│   │   ├── schema.prisma             # Modelos e relações
│   │   ├── create-users.ts           # Provisionamento de papéis restritos do banco
│   │   ├── seed.ts                   # Seed de desenvolvimento
│   │   └── seed-phase1-e2e.ts        # Seed restrito aos testes E2E
│   ├── test/                         # Testes de integração/E2E da API
│   ├── .env.example                  # Modelo de configuração local
│   └── package.json                  # Scripts e dependências da API
├── web/                              # Frontend Next.js (App Router)
│   ├── app/                          # Rotas e páginas
│   │   ├── auth/                     # Login e cadastro profissional
│   │   ├── clientes/
│   │   │   ├── novo/                 # Cadastro de cliente orientado à atuação
│   │   │   └── [id]/                 # Prontuário e fluxos do cliente
│   │   │       ├── calculo-energetico/
│   │   │       ├── exames/
│   │   │       ├── nova-anamnese/
│   │   │       ├── nova-dieta/
│   │   │       ├── nova-reabilitacao/
│   │   │       ├── nova-suplementacao/
│   │   │       ├── novo-treino/
│   │   │       ├── rascunhos/[draftId]/
│   │   │       ├── treinos/[workoutId]/
│   │   │       └── visao-360/
│   │   ├── agenda/                   # Agenda profissional
│   │   ├── alimentos/                # Banco de alimentos (Nutrição)
│   │   ├── avaliacoes/               # Avaliações físicas / fisioterapêuticas
│   │   ├── biblioteca-reabilitacao/  # Biblioteca de exercícios de reabilitação (Fisio)
│   │   ├── dietas/                   # Planos alimentares (Nutrição)
│   │   ├── documentos-fisio/         # Central de documentos e altas COFFITO (Fisio)
│   │   ├── evolucao/                 # Evolução longitudinal
│   │   ├── exames/                   # Central de exames e requisições (Nutrição)
│   │   ├── exercicios/               # Biblioteca visual de exercícios (Personal)
│   │   ├── home/                     # Dashboard operacional por atuação
│   │   ├── metas/                    # Metas clínicas (Nutrição)
│   │   ├── modelos-planos/           # Modelos de planos alimentares (Nutrição)
│   │   ├── modelos-reabilitacao/     # Modelos de protocolos (Fisio)
│   │   ├── modelos-treinos/          # Modelos de treino (Personal)
│   │   ├── pacotes/                  # Pacotes de sessões (Fisio)
│   │   ├── reabilitacao/             # Planos de reabilitação (Fisio)
│   │   ├── receitas/                 # Receitas versionadas (Nutrição)
│   │   ├── relatorios/               # Relatórios gerenciais (Nutrição / Fisio)
│   │   ├── retornos/                 # Retornos e cadência (Nutrição / Personal)
│   │   └── treinos/                  # Planos de treino (Personal)
│   ├── components/
│   │   ├── auth/                     # Boundaries, SessionScreen e reautenticação
│   │   ├── brand/                    # Componente oficial SafeMoveBrand
│   │   ├── dashboard/                # Painéis profissionais
│   │   ├── design/                   # Contratos e direção visual
│   │   ├── features/                 # Componentes por domínio
│   │   │   ├── appointments/         # Calendários e atendimentos
│   │   │   ├── clients/              # Diretório e prontuários
│   │   │   ├── dashboard/            # Resumos operacionais
│   │   │   ├── diet/                 # Planos e modelos alimentares
│   │   │   ├── evolution/            # Gráficos e métricas de evolução
│   │   │   ├── follow-ups/           # Retornos e cadência
│   │   │   ├── goals/                # Metas e alertas
│   │   │   ├── lab-exams/            # Exames, pedidos e marcadores
│   │   │   ├── management/           # Indicadores executivos
│   │   │   ├── observability/        # Painel administrativo de Web Vitals
│   │   │   ├── physio/               # Mapa corporal, escalas, protocolos, pacotes e documentos
│   │   │   ├── placeholder/          # Componentes auxiliares de estado
│   │   │   ├── recipes/              # Receitas e versões
│   │   │   └── training/             # Editor, rascunhos, volume, periodização e biblioteca
│   │   ├── feedback/                 # Estados de carregamento e erro
│   │   ├── layout/                   # AppShell, sidebar, header e navegação mobile
│   │   ├── marketing/                # Apresentação das áreas na landing page
│   │   ├── observability/            # Coleta de métricas Web Vitals
│   │   ├── providers/                # QueryProvider
│   │   └── ui/                       # Primitivos Radix/shadcn reutilizáveis
│   ├── contexts/                     # AuthContext e sincronização entre abas
│   ├── hooks/
│   │   ├── core/                     # Hooks de perfil e infraestrutura
│   │   ├── features/                 # Hooks TanStack Query por domínio
│   │   └── ui/                       # Hooks de interface
│   ├── lib/                          # Cliente API, builders de impressão PDF A4, RBAC e utilitários
│   ├── types/                        # Tipos de domínio do frontend
│   ├── styles/                       # Estilos globais
│   ├── public/                       # Logos, favicons, ícones e arquivos estáticos
│   ├── scripts/                      # Gerador de assets e gates pós-build
│   ├── test/                         # Setup dos testes Vitest
│   ├── cypress/                      # Testes E2E no navegador
│   ├── .env.example                  # Modelo de configuração local
│   └── package.json                  # Scripts e dependências da web
├── docs/
│   ├── agents/                       # Registros de coordenação dos agentes
│   ├── app/guides/                   # Guias da aplicação
│   ├── assets/
│   │   ├── brand/                    # Fontes oficiais da marca SafeMove
│   │   └── readme/                   # Capturas usadas neste README
│   ├── planning/                     # Documentos de planejamento
│   ├── runbooks/                     # Procedimentos operacionais e relatórios de verificação
│   ├── superpowers/
│   │   ├── plans/                    # Planos de implementação
│   │   └── specs/                    # Especificações de funcionalidades
│   ├── ARCHITECTURE.md
│   ├── database-baseline.md
│   ├── DECISIONS.md
│   ├── SECURITY.md
│   └── TASKS.md
├── .github/workflows/                # Pipeline de CI
├── scripts/                          # Scripts operacionais na raiz
├── docker-compose.yml                # Serviços locais da API e web
├── docker-compose.test.yml           # PostgreSQL isolado para testes
├── Dockerfile                        # Imagem de produção da API
├── AGENTS.md                         # Orientações para agentes de IA
└── PRODUCT.md                        # Visão, personas e princípios do produto
```

Cada módulo NestJS agrupa `*.module.ts`, `*.controller.ts`, `*.service.ts`, DTOs e testes unitários junto ao domínio. Na web, `app/` organiza as rotas; `components/features/` e `hooks/features/` reúnem a interface e os dados de cada funcionalidade.

---

## Executar localmente

### Pré-requisitos

- Node.js 22 (ou compatível com Next.js 16 e NestJS 11)
- npm
- PostgreSQL 16 acessível pela máquina
- Docker Compose, caso prefira executar a API e a web em containers

### Configurar as variáveis de ambiente

Na raiz do repositório, crie os arquivos locais a partir dos exemplos:

```powershell
Copy-Item api/.env.example api/.env.runtime
Copy-Item web/.env.example web/.env.local
```

Configure `api/.env.runtime` com `CLINICAL_DATABASE_URL`, `AUTH_DATABASE_URL` e `JOBS_DATABASE_URL`, cada uma com seu papel restrito, além de `JWT_SECRET` e `ALLOWED_ORIGINS`. Crie `api/.env.migrate` contendo somente `DIRECT_URL` com a conexão do migrador, mantendo a credencial privilegiada isolada do ambiente do processo HTTP da API. Em `web/.env.local`, configure `NEXT_PUBLIC_API_URL=http://localhost:3000` para desenvolvimento local.

Não versione `.env`, `.env.runtime`, `.env.migrate`, `.env.local` ou credenciais. Para configurar bancos remotos, consulte [`docs/database-baseline.md`](docs/database-baseline.md).

### Iniciar API e web

Em um terminal:

```powershell
cd api
npm install
npx prisma migrate deploy
npm run start:dev
```

Em outro terminal:

```powershell
cd web
npm install
npm run dev
```

A aplicação web ficará disponível em `http://localhost:3001` e a API em `http://localhost:3000`.

### Usar Docker Compose

Depois de configurar `api/.env.runtime`, `api/.env.migrate` e `web/.env.local`, execute na raiz:

```powershell
docker compose up --build
```

O Compose inicia a API e a web; **não cria um serviço PostgreSQL**. O banco deve estar disponível separadamente e acessível de dentro dos containers. Se o banco estiver na máquina host, utilize um hostname acessível pelo Docker em vez de `localhost` nas URLs da API.

---

## Testes e validações

```powershell
# API: unitários, lint e build
cd api
npm test
npm run lint
npm run build

# API: E2E com PostgreSQL 16 isolado (porta 5434)
cd ..
docker compose -f docker-compose.test.yml up -d
cd api
npm run test:e2e

# Web: tipos, lint, unitários e build com validação standalone/CSP
cd ..\web
npm run typecheck
npm run lint
npm test
npm run build
```

O comando `npm run build` em `web/` executa automaticamente o `postbuild` (`assert-direction-contract.mjs` e `assert-standalone-runtime.mjs`). Os fluxos E2E de navegador podem ser executados em `web/` com `npm run e2e` e `npm run e2e:real` após o build.

---

## Privacidade e segurança

O SafeMove aplica defesa em profundidade entre frontend, API e banco de dados:

- **Sessão e autenticação:** senhas com bcrypt (12 rounds), `AuthSession` persistida no PostgreSQL, access JWT (15 minutos) e refresh token opaco rotativo (hash SHA-256) armazenados em cookies `HttpOnly`. A renovação de sessão entre abas é serializada via Web Locks, o encerramento de sessão limpa os caches em memória e a tela `SessionScreen` protege o conteúdo clínico durante revalidações e saídas.
- **Autorização e CSRF:** `JwtAuthGuard` registrado globalmente via `APP_GUARD`, verificação estrita de origem (`ALLOWED_ORIGINS`), proteção por token `X-CSRF-Token` e isolamento estrito por `professionalId` via `ClientAccessService`, `ClinicalContextInterceptor` e `ClinicalResponseValidator`.
- **Banco de dados (RLS e papéis segregados):** tabelas clínicas protegidas com Row-Level Security no PostgreSQL e credenciais separadas por função (`safemove_clinical`, `safemove_auth`, `safemove_jobs`), com Data API pública bloqueada (`safemove_data_api_denied`).
- **Frontend e impressão:** Content-Security-Policy com nonce de 128 bits por requisição, ausência total de dados clínicos em `localStorage` ou `sessionStorage`, cache em memória isolado por sessão/Client e builders de impressão HTML A4 escapados sem scripts inline.

Leia [`docs/SECURITY.md`](docs/SECURITY.md) antes de alterar autenticação, autorização ou dados clínicos. O SafeMove não declara certificação regulatória ou conformidade clínica externa a partir da implementação técnica descrita neste repositório.

---

## Documentação

- [Visão e princípios do produto](PRODUCT.md)
- [Arquitetura do sistema](docs/ARCHITECTURE.md)
- [Registros de decisões arquiteturais (ADRs)](docs/DECISIONS.md)
- [Modelo de segurança](docs/SECURITY.md)
- [Histórico e backlog de tarefas](docs/TASKS.md)
- [Baseline e migrações do banco](docs/database-baseline.md)

---

## Contribuição

Contribuições e relatos de problemas são bem-vindos. Abra uma
[issue](https://github.com/Gustavo13Cs/ecossistema-resiliencia/issues) com o
contexto, comportamento esperado e passos para reproduzir, evitando incluir
informações pessoais ou dados clínicos.
