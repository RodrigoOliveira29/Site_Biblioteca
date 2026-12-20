# Site Biblioteca

Portal de documentação e blog do projeto **Biblioteca**, desenvolvido com [Docusaurus](https://docusaurus.io/) e publicado automaticamente via **GitHub Pages**.

Este site reúne o guia rápido de instalação, a explicação dos menus, as regras de requisição e regulamento, a arquitetura do sistema e os artigos de acompanhamento do projeto.

## Ligações Principais

- **Portal Online (GitHub Pages):** https://rodrigooliveira29.github.io/Site_Biblioteca/
- **Repositório da Aplicação (`Biblioteca`):** https://github.com/RodrigoOliveira29/Biblioteca
- **Repositório do Portal (`Site_Biblioteca`):** https://github.com/RodrigoOliveira29/Site_Biblioteca

## O que encontras neste portal

- **Documentação (`docs/`):**
  - Introdução e visão geral dos módulos do sistema (`Utilizadores`, `Catálogo`, `Requisições`, `Prazos`, `Favoritos` e `Informações`).
  - **Guia Rápido** com passos de instalação, localização do `main.py` e regulamento de requisições.
- **Blog (`blog/`):**
  - Artigos com o resumo das funcionalidades, catálogo, gestão de prazos e novidades do lançamento do portal.
- **Página Inicial (`src/`):**
  - Apresentação rápida da aplicação com acesso direto à documentação.

## Estrutura do Projeto

```text
Site_Biblioteca/
├── blog/                # Artigos e publicações do blog
├── docs/                # Páginas de documentação em Markdown
│   ├── guia-rapido/     # Instalação, menus e regulamento
│   └── intro.md         # Página principal da documentação
├── src/
│   ├── css/custom.css   # Estilos personalizados (tema, blog, etc.)
│   └── pages/           # Página inicial e componentes React
├── static/img/          # Imagens e capturas de ecrã usadas no site
├── docusaurus.config.ts # Configuração do site, navbar e footer
└── package.json         # Dependências e scripts npm
```

## Comandos para Correr o Site e Gerir o Projeto

### 1. Clonar e instalar dependências

```bash
git clone [https://github.com/RodrigoOliveira29/Site_Biblioteca.git](https://github.com/RodrigoOliveira29/Site_Biblioteca.git)
cd Site_Biblioteca
npm install
```

### 2. Correr localmente

```bash
npm start
```

### 3. Build

```bash
npm run build
```

### 4. Deploy no GitHub Pages

Com SSH:

```bash
USE_SSH=true npm run deploy
```

Sem SSH:

```bash
GIT_USER=RodrigoOliveira29 npm run deploy
```