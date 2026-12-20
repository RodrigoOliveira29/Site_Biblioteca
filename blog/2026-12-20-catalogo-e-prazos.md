---
slug: catalogo-e-prazos
title: "Catálogo e gestão de prazos: regras e parâmetros do TP2 no portal TP3"
authors: [bernardo]
tags: [catalogo, prazos, tp3, docusaurus]
---

Resumo prático de como funciona o catálogo de livros e a gestão de prazos definidos no **TP2**, agora reunidos no portal em **Docusaurus** para o **TP3**.

{/* truncate */}

## Catálogo (`catalogo.py`)

O arranque conta com **10 livros pré-carregados em memória**, cada um com os seguintes campos:

* `id`, `titulo`, `autor`, `genero`, `ano`, `disponivel`, `descricao`

## Prazos e regras (`Requisicoes.py`, `prazos.py`, `main.py`, `informacoes.py`)

| Parâmetro | Código (TP2) | Regulamento (`informacoes.py`) |
| :--- | :--- | :--- |
| Prazo base | 14 dias (`date.today() + timedelta(days=14)`) | 15 dias |
| Aviso prévio | `dias_aviso=3` (`prazos.py`, `main.py`, `Requisicoes.py`) | — |
| Limite / renovação | — | 3 obras em simultâneo / +7 dias (sem reservas) |
| Atraso | Alertas quando faltam até 3 dias, no próprio dia ou em atraso | Suspensão temporária |

> **Nota:** na documentação do **TP2** encontram-se registados dois valores distintos para o prazo de empréstimo: **14 dias** no código (`Requisicoes.py`) e **15 dias** no regulamento (`informacoes.py`). Ver detalhe em [Catálogo e Prazos](/docs/funcionalidades/catalogo-e-prazos).