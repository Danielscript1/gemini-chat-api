# Backend - Chat API

Backend desenvolvido com Express, TypeScript, Prisma e PostgreSQL.

## 🚀 Tecnologias

- **Express** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma** - ORM para banco de dados
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **Zod** - Validação de dados

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn

## 🔧 Instalação

### Rodar com Docker (Recomendado)

1. Instale as dependências:
```bash
npm install
```

2. Configure as variáveis de ambiente no arquivo `.env`:
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/chat?schema=public
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:5173
GEMINI_API_KEY=sua_chave_aqui
JWT_SECRET=seu_secret_aqui
```

3. Inicie o banco de dados e aplique as migrations:
```bash
npm run docker:setup
```

> **Nota:** O comando `docker:setup` já configura o Prisma automaticamente (gera o cliente e cria as tabelas). Não é necessário executar `prisma:gen` ou `prisma:dev` manualmente.

### Instalação Manual (Sem Docker)

1. Instale as dependências:
```bash
npm install
```

2. Configure o banco de dados no arquivo `.env`:
```env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/seu_banco?schema=public
```

3. Configure o Prisma:
```bash
npm run prisma:gen
npm run prisma:dev
```

4. Configure o GEMINI (IA)

Para que a aplicação funcione corretamente com a IA do Google (Gemini), é necessário criar uma API Key.

    a) Criar a API Key

    Acesse o link abaixo e faça login com sua conta Google:
    👉 https://aistudio.google.com/api-keys
    👉 Clique em “Create API key” (Criar chave de API).
    👉 Copie a chave gerada (GEMINI_API_KEY) para sua .env

    

## 🏃 Executando

### Desenvolvimento
```bash
npm run dev
```


## 📁 Estrutura do Projeto

```
src/
├── config/          # Configurações (banco de dados)
├── controllers/     # Lógica de negócio (organizados por domínio)
│   ├── auth/        # Controllers de autenticação
│   └── message/     # Controllers de mensagens
├── middlewares/     # Middlewares (auth, error, validation)
├── routes/          # Definição de rotas
├── types/           # Tipos TypeScript
├── utils/           # Utilitários (JWT, bcrypt, validation)
└── server.ts        # Arquivo principal do servidor
```

## 🗄️ Banco de Dados

O banco de dados é gerenciado pelo Prisma. Para visualizar:

```bash
npx prisma studio
```

## 🔒 Segurança

- Senhas são hasheadas com bcrypt
- Tokens JWT com expiração de 7 dias
- Validação de dados com Zod
- Middleware de autenticação em rotas protegidas

