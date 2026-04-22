# Risk Analyzer BR

Aplicação frontend que consulta CNPJs públicos via [BrasilAPI](https://brasilapi.com.br) e calcula um **score de risco (0-100)** com nível **baixo / médio / alto**, mantendo um histórico persistente de consultas.

Projeto de aprendizado para migração de stack (Vue 2/Vuetify → React/Next.js/TS/Redux Toolkit/TailwindCSS).

---

## 🧱 Stack

- **Next.js 16** (App Router + Turbopack)
- **React 19**
- **TypeScript 5**
- **Redux Toolkit** + **react-redux** (estado global)
- **TailwindCSS 4** (CSS-first config com `@theme`)
- **BrasilAPI** (fonte de dados de CNPJ)

---

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000).

Scripts disponíveis:

| Comando | O que faz |
|---|---|
| `npm run dev` | Dev server com Turbopack (hot reload) |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Roda o ESLint |

---

## 🗂️ Estrutura

```
app/
├── layout.tsx                 — layout raiz (envolve tudo com ReduxProvider)
├── page.tsx                   — home (busca + resultado + histórico)
├── globals.css                — Tailwind + tema
└── empresa/[cnpj]/
    ├── page.tsx               — rota dinâmica server component
    └── EmpresaDetalhe.tsx     — client que consulta e renderiza

components/
├── SearchInput.tsx            — input de CNPJ + botão
├── RiskBadge.tsx              — pill colorida (baixo/médio/alto)
├── CompanyCard.tsx            — cartão com dados da empresa + análise
└── HistoryList.tsx            — lista filtrável/ordenável do histórico

services/
├── api.ts                     — fetch na BrasilAPI + validação de CNPJ
└── empresa.service.ts         — orquestra API + store (dispatch)

store/
├── store.ts                   — configuração do Redux
├── provider.tsx               — Provider client-side
├── persist.tsx                — hidratação/persistência localStorage
├── hooks.ts                   — useAppDispatch/useAppSelector tipados
└── companySlice.ts            — estado + reducers + actions

utils/
└── riskAnalyzer.ts            — regras de risco puras (sem UI/HTTP)

types/
└── company.ts                 — tipos TS (Empresa, AnaliseRisco, etc.)
```

---

## 🧠 Decisões de arquitetura

### Separação em camadas
```
UI (components/, app/)
  ↓ chama
services/empresa.service.ts     — orquestração
  ↓ usa
services/api.ts                 — HTTP puro
utils/riskAnalyzer.ts           — regras de negócio puras
store/companySlice.ts           — estado global
```

- `api.ts` **só** faz HTTP e valida CNPJ.
- `riskAnalyzer.ts` é função pura: recebe empresa → devolve análise. Testável sem mocks.
- `empresa.service.ts` é a ponte: chama API, calcula risco e dispara actions do Redux. Componentes só chamam `consultarEmpresa(dispatch, cnpj)`.

### Redux Toolkit no estilo Vuex/Pinia
Os reducers do slice (`definirCarregando`, `definirErro`, `definirResultado`, `adicionarAoHistorico`, ...) são as "mutations". O `empresa.service.ts` joga com eles na sequência, igual um módulo de API do Vuex — o componente não sabe de store.

### Persistência localStorage
`store/persist.tsx` é um Client Component montado no Provider que:
1. Lê `risk-analyzer:historico` do localStorage no mount e dispara `carregarHistorico(...)`.
2. `subscribe`-a o store: toda vez que o slice de histórico muda, salva no storage.

---

## 📐 Regras de risco

A função `analisarRisco(empresa)` começa em **score 100** e desconta:

| Regra | Impacto |
|---|---|
| Empresa não está **ATIVA** | −50 |
| Menos de **1 ano** de atividade | −25 |
| Entre 1 e **3 anos** de atividade | −10 |
| Capital social **< R$ 10.000** | −15 |
| Quadro societário (QSA) **vazio** | −20 |

Score é limitado a `[0, 100]` e mapeado para:

- **≥ 75** → `baixo`
- **45–74** → `medio`
- **< 45** → `alto`

---

## 🧪 CNPJs para testar

| CNPJ | Empresa | Expectativa |
|---|---|---|
| `00.000.000/0001-91` | Banco do Brasil | Baixo |
| `27.865.757/0001-02` | Nubank | Baixo |
| `99.999.999/0001-99` | — | Erro 404 |
| `123` | — | Validação local |

---

## 🚢 Deploy

Recomendado: **Vercel**. Basta conectar o repositório Git — zero config.

```bash
npx vercel
```

---

## 🎓 O que este projeto exercita

- App Router (Server vs Client Components, rotas dinâmicas)
- Hooks React (`useState`, `useEffect`, `useMemo`)
- Redux Toolkit (`createSlice`, `PayloadAction`, reducers Immer)
- Hooks tipados (`useAppDispatch`, `useAppSelector`)
- TypeScript prático (`interface`, `Record<K, V>`, `type NivelRisco = "baixo" | ...`)
- Tailwind v4 (sem `tailwind.config.js`, `@theme inline`)
- Separação de responsabilidades (HTTP / regras / UI / estado)
- Persistência local via `store.subscribe`
