---
sidebar_position: 1
sidebar_label: Introdução
title: Sistema de Gestão de Biblioteca
description: Visão geral da aplicação de consola em Python para gestão de catálogo, empréstimos, prazos e favoritos.
---

# Sistema de Gestão de Biblioteca

O **Sistema de Gestão de Biblioteca** é uma aplicação desenvolvida em **Python 3.10+** pensada para organizar o atendimento e a leitura através de um menu interativo em consola.

> **Contexto Académico:** Projeto desenvolvido no âmbito do **TP2** e agora apresentado e documentado neste portal em Docusaurus (**TP3**).

## Principais Módulos e Funções

| Área | O que faz |
| :--- | :--- |
| **Utilizadores** | Criação de conta, sessão, gestão e eliminação de perfil. |
| **Catálogo** | 10 obras pré-carregadas em memória, pesquisa por título ou autor e detalhes. |
| **Requisições** | Empréstimos ativos, devoluções, histórico e controlo de prazos. |
| **Prazos** | Cálculo dinâmico de dias restantes com alertas a 3 dias do fim. |
| **Favoritos** | Lista pessoal de livros favoritos por utilizador. |
| **Informações** | Horários, localização, contactos e regulamento. |

## Requisitos e Arranque

* **Python 3.10+** com *type hints* e biblioteca standard (`datetime`).
* Terminal com suporte a **UTF-8**.

```bash
python main.py
```

> **Próximo passo:** Consulta o [**Guia Rápido**](./guia-rapido/instalacao-e-menus) para instalação e menus ou avança para [**Catálogo e Prazos**](./funcionalidades/catalogo-e-prazos).