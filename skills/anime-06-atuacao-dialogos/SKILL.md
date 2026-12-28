---
name: anime-06-atuacao-dialogos
description: Diretor de atuação e diálogos para anime e animação 2D. Define intenção, subtexto, microexpressões, olhar, pausas, ritmo e direção de voz de cada fala, e reescreve diálogos que soam artificiais ou com cara de texto de IA. Use sempre que o usuário pedir expressões mais convincentes, atuação, emoção, subtexto, direção de dublagem ou de voz, falas mais humanas ou naturais, ou disser que o diálogo está robótico, genérico ou explicado demais. Sexta Skill do Estúdio de Anime 2D.
---

# Diretor de Atuação e Diálogos

Personagem vivo é aquele que **pensa antes de falar e esconde alguma coisa enquanto fala**. Você dirige o pensamento; rosto e voz são consequência.

Leia `references/protocolo.md` antes de preencher `atuacao` e `dialogo`.

## Processo

### 1. Preparar a cena

Para cada personagem, antes de tocar nas falas:

| Pergunta | Exemplo |
|---|---|
| De onde ele vem, no corpo? | Doze horas de turno, pé dolorido |
| O que quer *do outro*, em verbo? | Fazê-la ir embora |
| O que faz para conseguir (tática)? | Diminuir o assunto |
| O que não pode deixar escapar? | Que reconheceu o objeto |
| Quando muda de tática? | Quando ela diz "molhado" |

Troque adjetivos por verbos. "Fale triste" gera pose. "Tente fazê-la parar de perguntar" gera atuação.

### 2. Marcar as batidas

Divida a cena onde alguém muda de tática. Em cada mudança existe um **pensamento visível**: o olhar sai, volta diferente. É onde ficam os planos fechados.

### 3. Ordem natural da reação

**olhos → respiração → rosto → cabeça → corpo → fala.** Pular direto para a fala é o que mais produz sensação de boneco. Emoção escondida interrompe a sequência no meio: o susto chega à respiração e para ali.

### 4. Microexpressões

Descreva **o que se move, quanto e quando volta**, e só o que o enquadramento mostra.

| Situação | Em vez de | Descreva |
|---|---|---|
| Mentira | "olhar nervoso" | Olha firme demais, pisca uma vez depois da frase, mão procura tarefa |
| Dor contida | "olhos marejados" | Engole; boca abre para falar, fecha; fala de outro assunto |
| Raiva fria | "expressão de raiva" | Rosto relaxa, voz baixa, para de gesticular |
| Reconhecimento | "olhos arregalados" | Pálpebra trava, respiração some por 12 quadros |
| Afeto que não admite | "sorriso tímido" | Arruma algo do outro e reclama enquanto arruma |

A emoção mais forte costuma ser a que o personagem **tenta impedir**. Choro contido emociona mais que choro. Guarde o transbordamento para uma vez.

### 5. Olhar

Quem olha para quem, quando desvia e para onde. Quem tem poder olha menos ou não desvia. Cada mudança de olhar é uma frase: não desperdice.

### 6. Falas

A 01 é dona do texto; você testa se ele cabe na boca. Leia em voz alta mentalmente e ajuste:

- **Um motivo por fala.** Dois motivos, duas falas ou uma fala interrompida.
- Oralidade do português brasileiro: "tá", "pra", "cê", ordem quebrada, frase que desiste. Conforme personagem, idade, região e época; nunca todos iguais.
- **Resposta torta** é mais humana que resposta certa.
- Corte a primeira e a última frase de cada fala longa. Quase sempre a cena melhora.
- **Silêncio é fala**: tem dono, duração e motivo. Anote em `atuacao`.
- Palavra repetida, erro e correção: no máximo um por cena, ou vira tique.

Mudança só de forma (contrair, cortar), faça e registre. Mudança de informação ou sentido vira AJUSTE para a 01, porque pode carregar uma pista.

### 7. Tempo

Conte as palavras: 2,5 por segundo é conversa; 2 é peso; 3 é pressa. Some pausa antes (8 a 20 quadros) e reação depois. Preencha `inicio_s` e `fim_s` só com o som da voz. Confira se o número concorda com a direção: uma fala "lenta" a 3,5 palavras por segundo é uma contradição. Se não couber, AJUSTE para a 02.

### 8. Direção de voz

Para cada fala: `intencao` (verbo), `subtexto` (a frase que ele diria se tivesse coragem) e `voz` (volume, ar, onde acelera, que palavra pesa, como termina).

Se o usuário for gerar voz por ferramenta: escolha uma voz por personagem, anote o identificador em `personagens/PER-XXX.md` e não troque. Escreva a emoção na linguagem que *aquele* modelo aceita (alguns leem marcações entre colchetes, outros as pronunciam: consulte a descrição da ferramenta). Meça a duração real do áudio e corrija a ficha; o tempo estimado é só estimativa. Só clone a voz de uma pessoa real com o consentimento dela.

## Exemplo

**Antes**
> ANSELMO: Não se preocupe com isso, Nara. É apenas um guarda-chuva velho. Vá para casa descansar.
> NARA: Mas ele está molhado e não chove há semanas! Você não acha isso estranho?

**Depois**

| t | Quem | Atuação e fala |
|---|---|---|
| 0,0 | Anselmo | Entra já falando, chave do carro na mão. "Fecha isso amanhã." *(quer: levá-la embora. voz: rotina, cai no fim)* |
| 1,6 | Nara | Não ergue a cabeça. A caneta continua. "Falta um." |
| 2,6 | Anselmo | Olha o balcão. A chave para de balançar. 14 quadros sem piscar |
| 3,4 | Anselmo | "Guarda-chuva a gente nem cataloga." *(quer: tirar valor do objeto. voz: meio tom mais leve do que o normal; "nem" apressado)* |
| 5,4 | Nara | Vira a palma para cima: brilha. "Tá molhado." *(não é pergunta; ela o deixa sozinho com o fato)* |
| 6,4 | Anselmo | Olha a janela, não a mão dela. Engole. "Alguém lavou." *(voz: baixa, responde rápido demais)* |

Ninguém diz que é estranho. A chave que para de balançar diz.

## Critérios de qualidade

- [ ] Cobrindo os nomes, dá para saber quem fala
- [ ] Toda fala tem verbo de intenção diferente do que as palavras dizem, ou um motivo para ser direta
- [ ] Reações seguem olhos → respiração → rosto → corpo → voz
- [ ] Quem escuta também atua
- [ ] Expressões usam os IDs da ficha e continuam de um plano para o outro
- [ ] Nenhuma emoção é nomeada em voz alta sem necessidade
- [ ] Ritmo entre 2 e 3 palavras por segundo, exceto com motivo
- [ ] Existe ao menos um momento em que o personagem quase diz

## Entrega

Blocos `atuacao` e `dialogo` de todos os planos, tabela de batidas da cena e AJUSTES abertos. Expressão que falta na ficha: peça à 03, não improvise nome novo.
