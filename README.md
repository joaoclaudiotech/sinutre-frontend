# SiNutre — Sistema de Acompanhamento Nutricional

O **SiNutre** é uma aplicação web desenvolvida para auxiliar usuários no acompanhamento de sua alimentação e de informações relacionadas à saúde. A plataforma permite cadastrar alimentos, registrar refeições, acompanhar o consumo diário de calorias e macronutrientes, definir metas nutricionais e visualizar indicadores de progresso.

O projeto foi desenvolvido com uma arquitetura separada entre frontend e backend, utilizando PostgreSQL para persistência dos dados.

## Aplicação em produção

| Componente | Endereço |
|---|---|
| Frontend — Vercel | https://sinutre-frontend-inky.vercel.app |
| Backend — Railway | https://sinutre-backend-production-a34f151c.up.railway.app |
| Health Check | https://sinutre-backend-production-a34f151c.up.railway.app/health |

## Repositórios

- **Frontend:** https://github.com/joaoclaudiotech/sinutre-frontend
- **Backend:** https://github.com/joaoclaudiotech/sinutre-backend

## Funcionalidades desenvolvidas

O projeto contempla os seguintes requisitos complementares definidos no documento oficial do Projeto Final do Curso MVP SiNutre.

### 1. Alimentos

**Requisito 01 — Alterar alimento cadastrado**
- Permite editar alimentos previamente cadastrados.
- Atualiza informações nutricionais por 100 gramas.

**Requisito 02 — Excluir alimento cadastrado**
- Permite excluir alimentos.
- Solicita confirmação antes da exclusão.
- Preserva a integridade dos relacionamentos com refeições.

**Requisito 03 — Validação de dados**
- Valida informações obrigatórias.
- Verifica a coerência dos dados nutricionais.
- Trata erros de entrada e apresenta mensagens ao usuário.

### 2. Perfil do usuário

**Requisito 04 — Cadastro de dados complementares**
- Cadastro de altura.
- Cadastro de peso.
- Definição da meta calórica diária.
- Seleção do nível de atividade física.
- Validação dos dados antes da persistência.

**Requisito 05 — Alteração de dados complementares**
- Permite atualizar as informações anteriormente cadastradas.
- Armazena o histórico dos registros de peso e das configurações nutricionais.

### 3. Dashboard

**Requisito 06 — Exibição da meta calórica**
- Apresenta a meta diária cadastrada pelo usuário.
- Recupera a informação armazenada no banco de dados.

**Requisito 07 — Sinalização de meta ultrapassada**
- Compara o consumo diário com a meta estabelecida.
- Apresenta indicação visual quando o consumo ultrapassa o limite.
- Informa a quantidade de calorias excedidas.

### 4. Métricas

**Requisito 08 — Página de métricas**
- Página de progresso acessível pelo menu principal.
- Apresenta indicadores relacionados ao IMC e ao consumo calórico.

**Requisito 09 — IMC e classificação**
- Calcula o Índice de Massa Corporal a partir da altura e do peso cadastrados.
- Exibe a classificação correspondente à faixa de IMC.

**Requisito 10 — Média calórica dos últimos sete dias**
- Calcula a média diária de calorias consumidas nos últimos sete dias.
- Apresenta a relação entre a média de consumo e a meta calórica estabelecida.
- Exibe um gráfico de consumo diário.
- Apresenta o histórico de peso.

### 5. Interface e sessão

**Requisito 11 — Logout**
- Permite encerrar a sessão do usuário.
- Remove o token de autenticação armazenado no navegador.
- Limpa o estado de autenticação.
- Redireciona para a página de login.

## Funcionalidades adicionais

Além dos requisitos complementares da avaliação, foram desenvolvidas funcionalidades adicionais para ampliar o gerenciamento nutricional:

- Cadastro de refeições.
- Seleção da categoria da refeição.
- Registro de descrição, data e horário.
- Associação de alimentos às refeições.
- Definição das quantidades em gramas.
- Cálculo de calorias e macronutrientes das refeições.
- Edição de refeições cadastradas.
- Alteração das informações e dos alimentos associados às refeições.
- Exclusão de refeições com confirmação.
- Atualização dos indicadores do dashboard após alterações e exclusões.
- Exibição do total de refeições, refeições do dia e refeições do mês.
- Interface responsiva para desktop e dispositivos móveis.

## Tecnologias utilizadas

### Frontend

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- daisyUI 5
- React Router
- Axios
- Phosphor Icons

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM 5.22
- PostgreSQL
- JSON Web Token (JWT)
- GitHub OAuth

### Infraestrutura e publicação

- GitHub — versionamento e hospedagem dos repositórios.
- Railway — hospedagem do backend e banco de dados PostgreSQL.
- Vercel — hospedagem do frontend.

## Estrutura do projeto

O SiNutre possui dois repositórios independentes.

**Frontend**

```text
sinutre-frontend/
├── src/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   └── types/
├── public/
├── package.json
└── vite.config.ts
```

**Backend**

```text
sinutre-backend/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── constants/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── app.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

## Banco de dados

O projeto utiliza PostgreSQL com Prisma ORM.

Os principais modelos são:

- User
- Meal
- Food
- MealFood
- WeightLog
- HealthData

O relacionamento entre usuários, alimentos, refeições e dados complementares permite manter as informações individualizadas por usuário autenticado.

As migrações do banco são gerenciadas pelo Prisma.

## Executar o projeto localmente

É necessário ter Node.js e PostgreSQL instalados e disponíveis.

### 1. Backend

Clone o repositório:

```bash
git clone https://github.com/joaoclaudiotech/sinutre-backend.git
cd sinutre-backend
npm install
```

Configure as variáveis de ambiente em um arquivo `.env`:

```env
DATABASE_URL=
PORT=3333
JWT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_CALLBACK_URL=http://localhost:3333/auth/github/callback
FRONTEND_URL=http://localhost:5173
```

Preencha os valores de acordo com seu ambiente local, sem compartilhar credenciais.

Gere o Prisma Client e inicie o servidor:

```bash
npx prisma generate
npm run dev
```

Backend local:

`http://localhost:3333`

### 2. Frontend

Clone o repositório:

```bash
git clone https://github.com/joaoclaudiotech/sinutre-frontend.git
cd sinutre-frontend
npm install
```

Crie o arquivo `.env.local`:

```env
VITE_API_URL=http://localhost:3333
```

Inicie o frontend:

```bash
npm run dev
```

Frontend local:

`http://localhost:5173`

### Scripts disponíveis no frontend

| Comando | Descrição |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Compila o TypeScript e gera a versão de produção |
| `npm run lint` | Executa o ESLint |
| `npm run preview` | Executa uma prévia da versão de produção |

### Scripts disponíveis no backend

| Comando | Descrição |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o backend em desenvolvimento |
| `npm run build` | Gera o Prisma Client e compila o TypeScript |
| `npm start` | Executa as migrações pendentes e inicia o servidor |

## Publicação

O frontend está hospedado na Vercel e o backend no Railway. O backend utiliza PostgreSQL para armazenar os dados da aplicação.

O endpoint `/health` permite verificar a disponibilidade da API.

## Projeto Final — Formação em Desenvolvimento Web Moderno

Projeto desenvolvido como parte da avaliação final do curso, com foco na evolução do MVP SiNutre por meio da implementação de funcionalidades reais no frontend e backend, integração com banco de dados e publicação em ambiente de produção.