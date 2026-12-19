---
slug: regras-emprestimo-arquitetura
title: Regras de Empréstimo e Arquitetura da Biblioteca
tags: [Arquitetura, Empréstimos, Biblioteca, Docusaurus]
---

Neste artigo apresentamos o resumo das regras de empréstimo implementadas e como estas se integram na arquitetura modular do sistema da Biblioteca.

<!-- truncate -->

## Organização dos Prazos e Devoluções

Para garantir a **consistência em memória**, sempre que um novo empréstimo é registado:

1. O sistema verifica o `Estado` do livro através do seu `ISBN`.
2. Valida o `ID` e o `Tipo` de utilizador.
3. Cria o registo de **Empréstimo** com a `Data` atual e o `Prazo` de devolução calculado.
4. Atualiza o estado do livro para indisponível até que a devolução seja registada.

Esta separação entre a interface, a lógica modular e as estruturas em memória facilita a manutenção e a evolução do projeto.
