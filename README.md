# Canil & Adestramento Castro

> Ficha de cadastro digital para tutores e painel administrativo para o Canil & Adestramento Castro.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![License](https://img.shields.io/badge/licença-MIT-green)

---

## Sobre o projeto

Aplicação full-stack para o **Canil & Adestramento Castro** com dois objetivos:

- **Tutores** preenchem uma ficha de cadastro detalhada em 7 etapas sobre si mesmos e seus cães antes do primeiro atendimento.
- **Administradora** acessa um painel protegido por senha para visualizar, buscar e gerenciar todos os cadastros armazenados no banco de dados.

### Arquitetura

```
┌─────────────────────┐        ┌──────────────────────┐        ┌──────────┐
│  React + Vite       │──HTTP──│  Express (Node.js)   │──SQL───│  MySQL   │
│  (porta 5173)       │  /api  │  (porta 3001)        │        │          │
└─────────────────────┘        └──────────────────────┘        └──────────┘
```

---

## Funcionalidades

### Ficha do Tutor (pública)
- Formulário de **7 etapas** com progresso visual (stepper)
- Validação por etapa com mensagens de erro inline
- Campos condicionais que aparecem conforme as respostas
- Feedback de envio com estado de carregamento e mensagem de erro

### Painel Administrativo (restrito)
- Login com senha
- Listagem de todos os cadastros em tabela, ordenados por data
- Busca em tempo real por nome do tutor, cão, telefone ou e-mail
- Visualização detalhada de cada cadastro
- Acesso rápido por telefone, e-mail e WhatsApp
- Exclusão de cadastros

### Experiência
- Tema **claro e escuro** com persistência no `localStorage` e suporte a `prefers-color-scheme`
- Layout totalmente **responsivo** (mobile, tablet e desktop)

---

## Tech Stack

| Camada | Tecnologia | Versão |
|---|---|---|
| Frontend | React | 18 |
| Build | Vite | 5 |
| Roteamento | React Router DOM | 6 |
| Backend | Node.js + Express | 18+ / 4 |
| Banco de dados | MySQL | 8+ |
| Driver MySQL | mysql2 | 3 |
| Tipografia | Inter (Google Fonts) | — |

---

## Pré-requisitos

- [Node.js](https://nodejs.org) **18+**
- [MySQL](https://dev.mysql.com/downloads/) **8+** rodando localmente (ou remoto)

---

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/canil-castro.git
cd canil-castro
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o banco de dados

Crie o banco e a tabela executando o schema:

```bash
mysql -u root -p < server/schema.sql
```

### 4. Configure as variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas credenciais:

```bash
cp .env.example .env
```

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=canil_castro
PORT=3001
```

### 5. Inicie o projeto

```bash
npm run dev
```

Isso sobe **frontend e backend simultaneamente**:
- Frontend: http://localhost:5173
- API: http://localhost:3001

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Frontend + backend em paralelo (desenvolvimento) |
| `npm run dev:client` | Apenas o frontend (Vite) |
| `npm run dev:server` | Apenas o backend (com hot-reload) |
| `npm run build` | Build de produção do frontend em `/dist` |
| `npm run preview` | Serve o build de produção localmente |
| `npm start` | Inicia o servidor em produção |

---

## Estrutura do projeto

```
canil-castro/
├── server/
│   ├── index.js          # Servidor Express com as rotas da API
│   ├── db.js             # Pool de conexão MySQL
│   └── schema.sql        # Script de criação do banco e tabela
├── src/
│   ├── api.js            # Cliente HTTP (fetch) centralizado
│   ├── components/
│   │   ├── Navbar.jsx        # Navbar com toggle de tema
│   │   ├── TutorForm.jsx     # Formulário de cadastro (7 etapas)
│   │   ├── SuccessPage.jsx   # Confirmação de envio
│   │   ├── AdminLogin.jsx    # Tela de login do painel
│   │   ├── AdminDashboard.jsx # Listagem e busca de cadastros
│   │   └── ClientDetail.jsx  # Visualização detalhada de um cadastro
│   ├── App.jsx           # Roteamento e gerenciamento de tema
│   ├── main.jsx          # Entry point React
│   └── index.css         # Design system (variáveis CSS, componentes)
├── public/
│   ├── logo-circular.jpeg
│   └── logo-square.jpeg
├── .env.example          # Template de variáveis de ambiente
├── .gitignore
├── index.html
├── package.json
├── vite.config.js        # Proxy /api → :3001 no desenvolvimento
└── DESIGN.md
```

---

## API REST

Base URL: `http://localhost:3001`

| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/submissions` | Cria um novo cadastro |
| `GET` | `/api/submissions` | Lista todos os cadastros |
| `GET` | `/api/submissions/:id` | Retorna um cadastro específico |
| `DELETE` | `/api/submissions/:id` | Remove um cadastro |

### Exemplo — criar cadastro

```bash
curl -X POST http://localhost:3001/api/submissions \
  -H "Content-Type: application/json" \
  -d '{"nomeCompleto":"João Silva","email":"joao@email.com","nomeCao":"Rex"}'
```

---

## Banco de dados

### Schema

```sql
CREATE TABLE submissions (
  id            VARCHAR(64)  PRIMARY KEY,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  nome_completo VARCHAR(255),
  email         VARCHAR(255),
  telefone      VARCHAR(30),
  nome_cao      VARCHAR(100),
  dados         JSON         NOT NULL
);
```

Os campos `nome_completo`, `email`, `telefone` e `nome_cao` são indexados para performance nas buscas. Todos os dados do formulário ficam armazenados na coluna `dados` (JSON), que suporta a estrutura flexível do formulário de 7 etapas.

---

## Rotas da aplicação

| Rota | Acesso | Descrição |
|---|---|---|
| `/` | Público | Formulário de cadastro (7 etapas) |
| `/sucesso` | Público | Confirmação após envio |
| `/admin` | Restrito | Login ou painel administrativo |
| `/admin/cliente/:id` | Restrito | Detalhe de um cadastro |

---

## Etapas do formulário

| # | Etapa | Campos obrigatórios |
|---|---|---|
| 1 | Tutor | Nome, CPF/RG, nascimento, e-mail, endereço, telefone, como conheceu |
| 2 | Família | Moradores, crianças, idosos, quem passeia, quem decide |
| 3 | O Cão | Nome e data de nascimento do cão |
| 4 | Comportamento | Situações de desconforto, interações com animais e humanos |
| 5 | Rotina | Passeios, comportamento sozinho, histórico |
| 6 | Saúde | Antirrábica, V8/V10, outras vacinas |
| 7 | Expectativas | Informações adicionais e contato de emergência |

---

## Área administrativa

### Acesso

Navegue até `/admin` e insira a senha de acesso.

> **Senha padrão:** `castro@admin`
>
> Para alterá-la, edite a constante `ADMIN_PASSWORD` em `src/components/AdminLogin.jsx`.

---

## Tema claro / escuro

O tema é controlado pelo atributo `data-theme` no `<html>`. Ordem de prioridade:

1. Valor salvo no `localStorage` (chave `theme`)
2. Preferência do sistema (`prefers-color-scheme`)
3. Padrão: tema claro

| Token CSS | Claro | Escuro |
|---|---|---|
| `--color-canvas` | `#ffffff` | `#111111` |
| `--color-canvas-soft` | `#fafafa` | `#0a0a0a` |
| `--color-ink` | `#171717` | `#ededed` |
| `--color-accent` | `#EBBA0C` | `#EBBA0C` |
| `--color-hairline` | `#ebebeb` | `#2a2a2a` |

---

## Licença

Este projeto está sob a licença MIT.
