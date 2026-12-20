---
sidebar_position: 3
title: Arquitetura do Sistema
---

# Arquitetura do Sistema

Esta página descreve a organização modular da aplicação de consola da Biblioteca (TP2), desenvolvida em **Python 3.10+** sem dependências externas, bem como as estruturas de dados mantidas em memória durante a execução.

## Organização Modular

O projeto está dividido por domínio funcional, com ponto de entrada em `main.py`:

* **`main.py`:** arranque, controlo de sessão e navegação entre menus principais.
* **`utilizadores.py`:** criação de conta, autenticação, edição de dados e eliminação de conta.
* **`catalogo.py`:** catálogo inicial em memória (10 livros), listagem, pesquisa e filtros.
* **`Requisicoes.py`:** requisições ativas, devoluções, histórico e integração com prazos.
* **`prazos.py`:** cálculo dinâmico de dias restantes e alertas de vencimento.
* **`favoritos.py`:** lista pessoal de livros favoritos associada a cada utilizador.
* **`informacoes.py`:** localização, horários, contactos e regulamento interno.

### Responsabilidades por elemento
* **Bernardo Gonçalves (`@BernardoGoncalves26`):** `catalogo.py` e `prazos.py`.
* **Rodrigo Oliveira (`@RodrigoOliveira29`):** `utilizadores.py` e `favoritos.py`.
* **João Montes (`@JoaoMontes79`):** `Requisicoes.py` e `informacoes.py`.

## Estruturas em Memória

Sem base de dados externa, o estado vive em memória através de estruturas nativas do Python:

* **Coleções principais:** listas e dicionários (`list[dict]`) para catálogo, contas, requisições ativas, histórico e favoritos por utilizador.
* **Catálogo (`catalogo.py`):** cada obra inclui `id`, `titulo`, `autor`, `genero`, `ano`, `disponivel` e `descricao`.
* **Tipagem:** uso de *type hints* e uniões como `list[dict] | None` e `date | None` (apenas biblioteca *standard*, incluindo `datetime`).

## Fluxo de Execução e Parâmetros

1. **Sem sessão:** criar conta (`utilizadores.criar_conta()`), iniciar sessão (`utilizadores.iniciar_sessao()`) ou sair.
2. **Com sessão (com avisos de prazo ao entrar):** acesso a Catálogo, Requisições, Favoritos, Prazos, Conta (`menu_conta()`) e Informações.
3. **Prazos e regras:**
   * Requisição no código (`Requisicoes.py`): 14 dias (`date.today() + timedelta(days=14)`).
   * Janela de aviso (`prazos.py`, `main.py`, `Requisicoes.py`): 3 dias (`dias_aviso=3`), cobrindo até 3 dias restantes, vence hoje e atraso.
   * Texto do regulamento (`informacoes.py`): referência a limite de 3 obras em simultâneo, empréstimo normal de 15 dias, renovação de 7 dias sem reservas e suspensão temporária por atraso.