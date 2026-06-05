# IAs utilizadas

1. ChatGPT
2. Gemini
3. Copilot

---

# Prompt utilizado

Crie uma aplicação web usando apenas HTML, CSS e JavaScript puro.

A aplicação deve possuir:

- Tela de login
- Usuário: aluno
- Senha: fiap2025

Após login correto:
- Exibir uma lista CRUD
- Permitir adicionar item no início
- Permitir adicionar item no final
- Permitir editar item individualmente
- Permitir remover item individualmente
- Lista deve atualizar automaticamente

Regras:
- Usar array de strings
- Sem objetos no array
- Sem frameworks
- Código organizado em funções
- Mostrar mensagens de erro na tela
- Não permitir campos vazios
- Ao cancelar edição, manter item original
- Remover item pelo índice
- Os campos de login não podem ser enviados vazios
- Nenhum item pode ser salvo com o campo vazio — a mensagem de erro deve aparecer na tela
- Ao editar um item, se o usuário cancelar ou confirmar com o campo vazio, o item original deve permanecer sem alteração
- A remoção de um item deve considerar sua posição na lista, não o seu valor — para evitar que itens com o mesmo texto sejam removidos ao mesmo tempo

---

# Problemas 

## ChatGPT
- CSS muito básico

## Gemini
- Usou muitas funções desconhecidas e desatualizadas, além de ignorar o pedido de não utilização de bibliotecas externas  

## Claude
- Ignorou pedidos referente a não utilizar estruturas não aprendidas

---

# IA escolhida

Escolhi o ChatGPT como base porque:
- O código estava mais organizado
- As validações estavam corretas
- O CRUD estava completo
- Precisou de poucos ajustes