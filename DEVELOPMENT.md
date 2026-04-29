# DEVELOPMENT.md — Guia Técnico para Desenvolvedores

> Documento de referência para quem vai continuar o desenvolvimento da plataforma **Health For All**.

---

## Visão Geral

Esta aplicação React é responsável pelo fluxo completo de contratação de planos de saúde da **Saúde Para Todos**. O usuário vem do site WordPress e percorre um wizard multi-step até finalizar a contratação.

**Site principal (WordPress):** https://somossaudeparatodos.com.br  
**Documentação API SIPROV:** https://doc.siprov.com.br  
**Admin SIPROV:** https://acesso.siprov.com.br/siprov-web/app/index.jsf

---

## Estrutura de Pastas

```
src/
├── assets/              # Imagens e recursos estáticos
├── components/
│   ├── ui/              # Componentes base (shadcn/ui): Button, Card, Input, Label...
│   │   └── custom/      # Componentes UI customizados
│   ├── wizard/          # Componentes do wizard multi-step
│   │   ├── step-indicator.tsx    # Barra de progresso dos steps
│   │   ├── step-container.tsx    # Wrapper de cada step
│   │   └── step-navigation.tsx   # Botões Anterior / Próximo
│   └── individual-life-card.tsx  # Card de apresentação de plano
├── layouts/
│   └── contract-layout.tsx  # Layout com header/footer para o fluxo de contratação
├── lib/
│   ├── supabase.ts      # Cliente Supabase (autenticação)
│   └── utils.ts         # Utilitários gerais (cn, etc.)
├── pages/
│   ├── contract/        # Pages do fluxo de contratação (Steps 1-7)
│   │   ├── plan-summary.tsx
│   │   ├── initial-registration.tsx
│   │   ├── personal-data.tsx
│   │   ├── address.tsx
│   │   ├── dependents.tsx
│   │   ├── documents.tsx
│   │   ├── payment.tsx
│   │   └── index.tsx    # Re-exports de todas as pages
│   └── plans/           # Pages de apresentação de planos (vindas do WordPress)
│       └── natural-person/
│           ├── indiduals/   # Individual: plus, full, total, present
│           └── familiar/    # Familiar: plus, full, total, present
├── services/
│   └── auth-service.ts  # Serviço de autenticação (OTP SMS/Email, signUp, signOut)
├── stores/
│   └── contract-store.ts  # Estado global do fluxo de contratação (Zustand + persist)
├── styles/
│   ├── index.css        # Base CSS / imports Tailwind
│   └── globals.css      # Variáveis CSS globais e temas de cores
├── types/               # Tipos TypeScript compartilhados
├── App.tsx              # Componente raiz
├── main.tsx             # Entry point
└── router.tsx           # Definição de rotas (React Router v7)
```

---

## Estado Global — `contract-store.ts`

Gerenciado via **Zustand** com `persist` (salvo no `localStorage` com chave `contract-storage`).

### Campos por step

| Step | Slice | Campos principais |
|---|---|---|
| 2 | `initialRegistration` | name, cpfCnpj, email, country, phone, phoneVerified, password |
| 3 | `personalData` | fullName, cpf, identityDocument, birthDate, gender, occupation, maritalStatus... |
| 4 | `address` | zipCode, street, number, neighborhood, city, state, phones[], emails[] |
| 5 | `dependents` | Array de `{ name, relationship, cpf, birthDate, gender }` |
| 6 | `settings` | dueDay, notes |

### Actions disponíveis

- `setPlan(type, level, personType)` — define o plano selecionado
- `setInitialRegistration(data)` / `setPersonalData(data)` / `setAddress(data)` / `setSettings(data)` — atualiza parcialmente cada slice
- `addDependent` / `removeDependent` / `updateDependent` — manipula lista de dependentes
- `nextStep()` / `prevStep()` / `setCurrentStep(n)` — controle de navegação
- `resetStore()` — limpa todo o estado

---

## Autenticação — `auth-service.ts`

Baseada em **Supabase Auth** com OTP (código de verificação).

### Métodos disponíveis

| Método | Descrição |
|---|---|
| `sendPhoneOtp(phone)` | Envia código OTP via SMS (valida DDD brasileiro) |
| `verifyPhoneOtp(phone, code)` | Verifica código OTP do SMS |
| `sendEmailOtp(email)` | Envia código OTP via e-mail |
| `verifyEmailOtp(email, code)` | Verifica código OTP do e-mail |
| `signUpWithEmail(email, password)` | Cria conta com e-mail e senha |
| `signOut()` | Encerra sessão |
| `getSession()` | Retorna sessão ativa |

### Configuração Supabase

No **Supabase Dashboard** é necessário habilitar:
- **Authentication → Providers → Phone** (para OTP SMS — requer Twilio ou similar configurado)
- **Authentication → Providers → Email** (habilitado por padrão)

---

## Integrações

### Supabase (Autenticação)
- Usado exclusivamente para autenticação OTP (SMS e e-mail) no Step 2
- Credenciais via variáveis de ambiente (`VITE_SUPABASE_*`)

### API SIPROV (Contratação — a implementar)
- **Base URL:** `https://acesso.siprov.com.br/siprov-api`
- **Autenticação:** POST `/ext/autenticacao` com Basic Auth → retorna Bearer Token (válido 12h)
- **Formato:** REST + JSON, HTTPS obrigatório
- **Verbos:** POST, GET, PUT (sem DELETE)
- Responsável por: criar adesões/contratos, cadastrar pessoas, gerar títulos financeiros (boleto, PIX, cartão)

### ViaCEP (Endereço)
- Autopreenchimento de endereço via CEP no Step 4
- URL: `https://viacep.com.br/ws/{cep}/json/`

---

## Padrão de Linguagem

| Contexto | Idioma |
|---|---|
| Código (variáveis, funções, tipos, arquivos) | **Inglês** |
| Textos visíveis ao usuário (UI) | **Português** |

### Convenções de nomenclatura

- **Arquivos/Pastas:** `kebab-case` (ex: `contract-store.ts`, `personal-data.tsx`)
- **Componentes:** `PascalCase` (ex: `StepIndicator`)
- **Variáveis/Funções:** `camelCase` (ex: `handleSubmit`, `currentStep`)
- **Tipos/Interfaces:** `PascalCase` (ex: `ContractState`, `PersonalData`)
- **Constantes:** `SCREAMING_SNAKE_CASE` (ex: `PLAN_DATA`)

---

## Alias de Importação (Vite)

Configurados em `vite.config.ts`:

| Alias | Caminho |
|---|---|
| `@` | `src/` |
| `@components` | `src/components/` |
| `@lib` | `src/lib/` |
| `@pages` | `src/pages/` |
| `@styles` | `src/styles/` |
| `@hooks` | `src/hooks/` |
| `@utils` | `src/utils/` |

---

## Temas de Cores por Plano

Definidos como variáveis CSS em `globals.css`:

| Plano | Cor | Variável |
|---|---|---|
| Plus Life | Roxo/Magenta | `plus-life-*` |
| Full Life | Verde | `full-life-*` |
| Total Life | Azul | `total-life-*` |
| Present Life | Laranja | `present-life-*` |

---

## Planos e Preços (Pessoa Física — Individual)

| Plano | Slug | Mensalidade | Adesão |
|---|---|---|---|
| Plus Life | `individual-plus` | R$ 153,90 | R$ 250,00 |
| Full Life | `individual-full` | R$ 136,50 | R$ 250,00 |
| Total Life | `individual-total` | R$ 120,30 | R$ 250,00 |
| Present Life | `individual-present` | R$ 52,20 | R$ 250,00 |

---

## Próximos Passos de Desenvolvimento

- [ ] **Integração SIPROV** — implementar service para criação de adesão/contrato após Step 7
- [ ] **Validação de formulários** — revisar schemas Zod em todos os steps
- [ ] **Upload de documentos** — implementar upload real para Supabase Storage no Step 6
- [ ] **Gateway de pagamento** — integrar boleto/PIX/cartão no Step 7 via SIPROV
- [ ] **Pessoa Jurídica** — criar fluxo e páginas para PJ (`src/pages/plans/juridical-person/`)
- [ ] **Rota não encontrada** — implementar `not-found.tsx` (arquivo existe, está vazio)
- [ ] **Testes** — adicionar testes unitários e de integração
- [ ] **Internacionalização** — avaliar necessidade de i18n
- [ ] **Deploy** — configurar CI/CD e ambiente de produção

---

## Limitações de Código

Seguir obrigatoriamente:
- Arquivos: máx. **500 linhas**
- Funções/Métodos: máx. **50 linhas**
- Classes: máx. **300 linhas**

Se um componente exceder esses limites, dividi-lo em módulos menores.
