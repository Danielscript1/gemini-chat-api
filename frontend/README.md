# Frontend - Chat Application

Aplicação frontend desenvolvida com React, TypeScript, Vite e Tailwind CSS.

## 🚀 Tecnologias

- **React** - Biblioteca JavaScript
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **React Router** - Roteamento
- **Axios** - Cliente HTTP
- **Socket.IO Client** - Comunicação em tempo real
- **Zod** - Validação de dados

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn

## 🔧 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Configure as variáveis de ambiente no arquivo `.env`:
```env
VITE_API_URL=http://localhost:3001/api
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🏃 Executando

### Desenvolvimento
```bash
npm run dev
```


## 📁 Estrutura do Projeto

```
src/
├── components/       # Componentes reutilizáveis
│   ├── Avatar/       # Avatar do usuário
│   ├── Button/       # Botões
│   ├── chat/         # Componentes do chat
│   ├── Input/        # Inputs
│   ├── Logo/         # Logo da aplicação
│   ├── Profile/      # Perfil do usuário
│   └── ThemeToggle/  # Toggle de tema
├── pages/            # Páginas da aplicação
│   ├── Login/        # Página de login
│   ├── Register/      # Página de registro
│   └── chat/         # Páginas do chat
├── routes/           # Configuração de rotas
├── schemas/          # Schemas de validação (Zod)
├── services/          # Serviços (API, WebSocket, Auth)
├── types/             # Tipos TypeScript
└── utils/             # Utilitários
```

## 🎨 Funcionalidades

- ✅ Autenticação (Login/Registro)
- ✅ Chat em tempo real via WebSocket
- ✅ Histórico de conversas
- ✅ Tema claro/escuro
- ✅ Integração com Gemini AI
- ✅ Validação de formulários
- ✅ Tratamento de erros

## 🔗 Integração com Backend

Certifique-se de que o backend está rodando na porta `3001` (ou ajuste a `VITE_API_URL` no `.env`).

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
