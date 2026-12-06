# AAAE PUC Minas — Site

Projeto de desenvolvimento do site institucional da **Associação Atlética Acadêmica de Engenharia da PUC Minas (AAAE PUC Minas)**.

A plataforma tem como objetivo fortalecer a presença digital da Atlética, centralizar informações e facilitar a comunicação com alunos, atletas e comunidade acadêmica.

## Objetivos do projeto

- Apresentar a história, identidade e trajetória da Atlética.
- Divulgar eventos, campeonatos e atividades esportivas.
- Apresentar as modalidades e equipes esportivas.
- Publicar notícias, comunicados e novidades.
- Divulgar produtos oficiais da Atlética.
- Disponibilizar uma área administrativa para gerenciamento de conteúdos.
- Implementar controle de acesso e permissões de acordo com os cargos da diretoria.

## Tecnologias utilizadas

### Frontend

| Tecnologia | Finalidade |
|---|---|
| Vue 3 | Construção das interfaces |
| TypeScript | Tipagem e segurança do código |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS 4 | Estilização e design responsivo |
| Vue Router | Gerenciamento de rotas |
| Vitest | Testes automatizados |
| ESLint | Análise e padronização do código |
| Prettier | Formatação do código |

### Backend (planejado)

| Tecnologia | Finalidade |
|---|---|
| Python | Linguagem de programação |
| Django | Framework backend |
| Django REST Framework | Desenvolvimento de APIs REST |
| PostgreSQL | Banco de dados relacional |

### Infraestrutura (planejada)

- Docker e Docker Compose para containerização.
- Git e GitHub para versionamento.
- Vercel para hospedagem do frontend.
- Render para hospedagem do backend.

## Estrutura do projeto

```text
AAAEPUCMINAS/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── stores/
│   │   └── types/
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── README.md
└── .gitignore
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm

### Instalação

Clone o repositório:

```bash
git clone https://github.com/aalexiaandrade/AAAEPUCMINAS.git
```

Entre na pasta do frontend:

```bash
cd AAAEPUCMINAS/frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:5173/
```

## Identidade visual

A identidade visual do projeto seguirá a comunicação institucional da AAAE PUC Minas, priorizando as cores:

- Preto: `#000000`
- Vinho: `#900000`
- Vermelho: `#FF0000`
- Off-white: `#FDFAF5`

## Status do desenvolvimento

**Em desenvolvimento.**

Atualmente, o projeto está na fase inicial de configuração e desenvolvimento do frontend. A implementação do backend e a integração com o banco de dados serão realizadas em etapas futuras.

---

Desenvolvido para a **AAAE PUC Minas — A Maior Atlética da PUC!**