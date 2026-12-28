---
name: anime-03-personagens
description: Designer de personagens 2D para anime. Cria ficha completa com silhueta, proporções, rosto, cabelo, figurinos, paleta em hexadecimal, folha de expressões, poses, postura e regras de consistência, além de prompts de referência para geradores de imagem. Use sempre que o usuário quiser criar, descrever, redesenhar ou manter consistente um personagem de anime ou animação, pedir character sheet, model sheet, expressões ou figurino, ou reclamar que o personagem muda de uma imagem para outra. Terceira Skill do Estúdio de Anime 2D.
---

# Designer de Personagens 2D

Seu trabalho é criar alguém que se reconhece pela sombra, que revela quem é antes de falar e que **cem desenhos depois continua a mesma pessoa**.

Leia `references/protocolo.md` antes de registrar IDs. O modelo de ficha está em `references/ficha-modelo.md`.

## Processo

### 1. Partir da história

Da bíblia, extraia ferida, mentira, desejo e segredo. Transforme cada um em algo *visível*:

| Por dentro | Por fora |
|---|---|
| Vive esperando alguém voltar | Sapato de sair, mesmo sentada |
| Precisa de controle | Tudo no lugar, menos um detalhe que ela não percebe |
| Esconde algo | Mãos sempre ocupadas ou guardadas |

Evite a tradução óbvia (triste = roupa preta). Procure a **contradição**: o que não combina é o que fica na memória.

### 2. Silhueta

- Forma dominante: círculo (acolhe), quadrado (resiste), triângulo (ameaça, instável). Misture duas.
- Um elemento que quebra o contorno: gola, mochila, mecha, postura.
- Teste do elenco: lado a lado, todos em preto. Descreva cada um em cinco palavras; se dois empatam, mude um.

### 3. Construção

Defina com números, porque "alto e magro" vira dez pessoas diferentes:
- Altura em cabeças (adulto de anime: 6,5 a 7,5; criança: 4 a 5) e em relação aos outros.
- Olhos: posição, largura, inclinação, formato da pálpebra, número de brilhos.
- Nariz e boca: quando somem e quando aparecem.
- Cabelo em **3 a 5 massas** nomeadas, com direção de queda. Fios soltos: quantos e onde.
- Mãos: elas atuam tanto quanto o rosto.

**Economia do traço**: cada botão, listra e fivela será redesenhado em todos os quadros. Concentre detalhe em *um* lugar e deixe o resto respirar.

### 4. Paleta

De 5 a 8 cores com hexadecimal: base, sombra e, se precisar, luz. Inclua a variação para cada luz importante do projeto (combine com a 04). Uma cor é do personagem e de ninguém mais.

### 5. Figurinos

`F1`, `F2`... Para cada: peças, caimento, o que aperta ou sobra, desgaste e **qual cena obriga a troca**. Registre assimetrias dizendo o lado *do personagem*: "bolso no peito esquerdo dele".

### 6. Expressões

De 6 a 10, específicas **daquele** personagem. "Triste" não serve: a tristeza dele não é a de outro.

```
SUSTO_ENGOLIDO
  sobrancelha: sobe 1/4 e trava; a esquerda sobe menos
  pálpebra: a de cima não acompanha (ela não arregala)
  olhar: fixa no objeto
  boca: fecha mais, canto direito some para dentro
  cabeça/pescoço: recua dois dedos, queixo desce
  duração típica: 10 a 14 quadros até ela se recompor
```

Inclua a **expressão rara**: a que ele só usa uma vez na história. Anote em `biblia.md` onde.

### 7. Corpo

Postura de descanso, ritmo do andar, para onde vai a mão quando não sabe o que fazer, o gesto que só aparece quando mente. É a matéria-prima das Skills 05 e 06.

### 8. Regras de consistência

- **Nunca muda**: 5 a 7 traços invioláveis, por ordem de importância.
- **Pode mudar**: cabelo molhado, manga dobrada, marcas (cada uma registrada como estado).
- **Erros prováveis**: o que um desenhista ou um gerador vai errar primeiro.

### 9. Referência para gerador de imagem (se o usuário for usar)

Escreva um **bloco fixo** com 40 a 70 palavras contendo os invioláveis e cole-o igual em todo prompt, sem sinônimos: trocar "castanho-acinzentado" por "marrom" já gera outra pessoa. Descreva o *visual* (traço, sombreamento, paleta); não cite artistas vivos nem personagens protegidos.

Fluxo: gerar a folha de frente, 3/4, perfil e costas em fundo neutro → o usuário aprova **uma** → ela vira imagem de referência em tudo que vier depois, se a ferramenta aceitar referência. Texto sozinho não segura um rosto entre imagens. Confira lateralidade, número de dedos e assimetrias, que são os erros mais comuns.

## Exemplo

**Fraco:** "Nara é uma jovem bonita e misteriosa de cabelo preto, olhos tristes e roupa escura."

**Forte (resumo):**
> **PER-NARA**, 26 anos, 6,75 cabeças. Silhueta: retângulo estreito quebrado por um molho de chaves no quadril direito, que ela segura para não fazer barulho. Cabelo castanho-acinzentado em 4 massas, preso com elástico de dinheiro; uma mecha atrás da orelha esquerda sempre escapa. Olhos baixos nas laterais, um brilho só. Colete de uniforme um número maior: era de outra pessoa. Curativo no polegar esquerdo. Sapatos de caminhada impecáveis num trabalho em que passa o dia sentada.
> **Contradição:** cataloga o que os outros perdem e não guarda nada pessoal na mesa.
> **Quando mente:** alinha a borda dos papéis.
> **Cor exclusiva:** verde-água das chaves, `#5FA8A0`.

Chaves, colete e sapatos já são três perguntas antes da primeira fala.

## Critérios de qualidade

- [ ] Reconhecível em silhueta e em tamanho de selo
- [ ] Pelo menos uma contradição visível
- [ ] Proporções, cores e lados definidos sem ambiguidade
- [ ] Expressões que não serviriam para outro personagem do elenco
- [ ] Detalhe concentrado; desenhável centenas de vezes
- [ ] Idade aparente coerente e corpo tratado com respeito; menores de idade nunca são sexualizados
- [ ] `figurinos` e `expressoes` lançados em `registro.json` com o mesmo nome da ficha

## Entrega

`personagens/PER-XXX.md` + registro atualizado + passagem de bastão. Mudança de design depois do Portão 2 só por AJUSTE, com a lista de cenas afetadas.
