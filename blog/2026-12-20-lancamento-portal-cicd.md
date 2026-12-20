---
slug: lancamento-portal-cicd
title: Lançamento do Portal e CI/CD com GitHub Actions
authors: [rodrigo]
tags: [lancamento, cicd, github-actions, docusaurus]
---

O portal de documentação da **Biblioteca** já está publicado com **Docusaurus** e **GitHub Pages**, com um fluxo de integração e entrega contínua (CI/CD) configurado para automatizar validações e atualizações.

## Automação com CI/CD

Para manter o portal atualizado de forma consistente e reduzir tarefas manuais, a publicação e validação do site foram integradas com **GitHub Actions**:

- **Configuração do portal (`docusaurus.config.js`):** Definição dos parâmetros do site e do `baseUrl` para o alojamento no GitHub Pages.
- **Workflow de testes (`test-deploy.yml`):** Executa a verificação do *build* nas alterações enviadas para garantir que não há erros antes de integrar na `main`.
- **Workflow de publicação (`deploy.yml`):** Gera e publica automaticamente o site no GitHub Pages quando o ramo `main` recebe novas alterações.

## O que já está disponível

- **Página inicial personalizada:** *Hero* com imagem de fundo, secção de destaques e navegação ajustada ao estilo da **Biblioteca**.
- **Documentação:** Guias e páginas dedicadas às funcionalidades do sistema, incluindo catálogo, prazos, utilizadores e favoritos.
- **Blog:** Espaço para partilhar novidades, marcos do projeto e atualizações técnicas.

A partir daqui, o foco passa por continuar a expandir a documentação e refinar as funcionalidades do portal.