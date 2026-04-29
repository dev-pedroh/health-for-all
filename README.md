# Health For All — Plataforma de Contratação de Planos de Saúde

Aplicação React para automação do processo de contratação de planos de saúde da **Saúde Para Todos**.

O usuário chega através do site WordPress ([somossaudeparatodos.com.br](https://somossaudeparatodos.com.br)) e é redirecionado para este app ao clicar no botão de um plano.

---

## Stack

| Tecnologia | Versão |
|---|---|
| React | 19 |
| TypeScript | 5.9 |
| Vite | 7 |
| TailwindCSS | 4 |
| React Router | 7 |
| Zustand | 5 |
| React Hook Form + Zod | 7 + 4 |
| Supabase JS | 2 |
| shadcn/ui (Radix UI) | — |

---

## Pré-requisitos

- **Node.js** >= 20
- **npm** >= 10

---

## Instalação e execução

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd health-for-all

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
# Copie o .env.example e preencha com suas credenciais Supabase
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
VITE_SUPABASE_URL=https://<seu-projeto>.supabase.co
VITE_SUPABASE_ANON_KEY=<sua-anon-key>
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=<sua-publishable-key>
```

> As chaves são obtidas em: **Supabase Dashboard → Settings → API**

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção (`dist/`) |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run lint` | Verifica erros de lint (ESLint) |
| `npm run format` | Formata o código (Prettier) |

---

## Rotas

Todas as rotas de contratação usam o parâmetro `:planSlug` para identificar o plano selecionado.

| Rota | Página | Descrição |
|---|---|---|
| `/` | `App` | Página inicial |
| `/contract/:planSlug` | `PlanSummaryPage` | Step 1 — Resumo do plano |
| `/contract/:planSlug/registration` | `InitialRegistrationPage` | Step 2 — Cadastro inicial |
| `/contract/:planSlug/personal-data` | `PersonalDataPage` | Step 3 — Dados pessoais |
| `/contract/:planSlug/address` | `AddressPage` | Step 4 — Endereço |
| `/contract/:planSlug/dependents` | `DependentsPage` | Step 5 — Dependentes |
| `/contract/:planSlug/documents` | `DocumentsPage` | Step 6 — Documentos |
| `/contract/:planSlug/payment` | `PaymentPage` | Step 7 — Pagamento |

### Slugs de planos

| Slug | Plano |
|---|---|
| `individual-plus` | Plus Life Individual |
| `individual-full` | Full Life Individual |
| `individual-total` | Total Life Individual |
| `individual-present` | Present Life Individual |
| `family-plus` | Plus Life Familiar |
| `family-full` | Full Life Familiar |
| `family-total` | Total Life Familiar |
| `family-present` | Present Life Familiar |

**Exemplo:** `http://localhost:5173/contract/individual-plus/registration`

---

## Documentação técnica

Consulte o arquivo [`DEVELOPMENT.md`](./DEVELOPMENT.md) para detalhes de arquitetura, padrões de código, integrações e próximos passos.
