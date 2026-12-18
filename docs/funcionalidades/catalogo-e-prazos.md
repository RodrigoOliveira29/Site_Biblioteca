---
sidebar_position: 3
sidebar_label: Catálogo e Prazos
title: Catálogo e Prazos
---

# Catálogo e Prazos

Esta secção reúne a documentação funcional do catálogo e da gestão de prazos da aplicação **Biblioteca** (TP2), mantida em memória com estruturas nativas de Python (`list[dict]`).

## 1. Catálogo (`catalogo.py`)

O catálogo arranca com **10 livros pré-carregados em memória**, cada um representado por um dicionário com os seguintes campos:

| Campo | Tipo | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| `id` | `int` | Identificador único do livro | `1` |
| `titulo` | `str` | Título da obra | `"Os Lusíadas"` |
| `autor` | `str` | Autor da obra | `"Luís de Camões"` |
| `genero` | `str` | Género literário | `"Epopeia"` |
| `ano` | `int` | Ano de publicação | `1572` |
| `disponivel` | `bool` | Disponibilidade atual para requisição | `True` |
| `descricao` | `str` | Sinopse/descrição da obra | Epopeia em dez cantos... |

Na navegação autenticada (`main.py`), o acesso faz-se através de **1. Catálogo -> `catalogo.menu_catalogo()`** (a par de Requisições, Favoritos, Prazos, Conta e Informações).

## 2. Requisições e Prazos (`Requisicoes.py`, `prazos.py`, `informacoes.py`)

- **Prazo calculado no código (`Requisicoes.py`):** 14 dias a contar da data atual (`date.today() + timedelta(days=14)`).
- **Janela de aviso (`prazos.py`, `main.py`, `Requisicoes.py`):** `dias_aviso=3`, exibindo alertas ao entrar com sessão iniciada quando faltam até 3 dias, quando o prazo termina hoje ou quando está atrasado.
- **Regras indicadas no regulamento (`informacoes.py`):** limite de **3 obras em simultâneo**, empréstimo normal de **15 dias**, possibilidade de renovação por mais **7 dias** sem reservas e **suspensão temporária** em caso de atraso.

> **Nota de consistência do TP2:** Existe uma diferença documentada na wiki entre o código (`Requisicoes.py`, 14 dias) e o texto do regulamento (`informacoes.py`, 15 dias e renovação de 7 dias). Se quiseres manter rigor máximo, convém confirmar com a equipa qual dos valores é o pretendido na versão final.

## 3. Fluxo de Consulta e Acompanhamento

- **Pesquisa e consulta:** feita no módulo `catalogo.py`.
- **Requisições e devoluções:** geridas em `Requisicoes.py` (empréstimos ativos, devoluções, histórico e integração com prazos).
- **Consulta de prazos:** cálculo dinâmico de dias restantes em `prazos.py` (`prazos.menu_prazos()`).