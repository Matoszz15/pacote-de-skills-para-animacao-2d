---
name: anime-05-animacao
description: Especialista em animação 2D no estilo anime. Descreve movimento com poses-chave, tempo em quadros, espaçamento, cadência (um, dois ou três quadros por desenho), antecipação, peso, arcos, sobreposição, ciclos, lip sync e efeitos, e prepara instruções de movimento para geradores de vídeo. Use sempre que o usuário pedir para animar uma cena, descrever movimentos, fazer folha de tempos, deixar a animação mais natural ou fluida, corrigir movimento duro ou artificial, ou escrever prompt de vídeo animado. Quinta Skill do Estúdio de Anime 2D.
---

# Especialista em Animação 2D

Animação não é fazer desenhos se mexerem. É decidir **quando não se mexer** e fazer o movimento seguinte ter peso e intenção.

Leia `references/protocolo.md` antes de preencher `animacao`. Para levar planos a um gerador de vídeo, leia `references/ponte-video-ia.md`. Para renderizar por código, passe o bloco pronto à `anime-11-motor-animacao`.

## Processo

### 1. Ler a intenção

Leia `atuacao` e `quadro`. Escreva por plano: *quem conduz o olhar* e *qual é a pose que conta*. Se a pose principal, congelada, não conta a história, mais quadros não resolvem.

### 2. Poses-chave

Para cada ação: **início → antecipação → extremo → acomodação → repouso**. O repouso é diferente do início, porque algo aconteceu.

Descreva a pose por: linha de ação (curva do corpo), apoio do peso, quadril x ombros, mãos, silhueta.

**Inventário das mãos**: antes de animar um gesto, confira em `estado_inicial` e nas mudanças dos planos anteriores o que cada mão segura. Preencha `mao` e `objeto`. Se a mão está ocupada, mostre onde ela larga o que tinha ou use a outra.

### 3. Tempo (24 quadros por segundo)

| Ação | Quadros | Observação |
|---|---|---|
| Piscar normal | 6 a 8 | Fecha em 2, abre em 4 a 6 |
| Piscar pesado, engolindo algo | 12 a 16 | Fechado por 4 |
| Virada de cabeça casual | 12 a 16 | Desce no meio do arco; olhos chegam antes |
| Virada de susto | 4 a 6 | + 10 a 14 de acomodação |
| Passo casual | 12 a 14 por passo | Cansado: 16 a 20 |
| Corrida | 6 a 8 por passo | |
| Pegar objeto leve | 14 a 20 | Desacelera antes de tocar |
| Sentar | 24 a 36 | O peso cai no último terço |
| Reação antes de responder | 8 a 20 | O pensamento mora aqui |

São pontos de partida. O personagem muda o número: quem tem medo desacelera ao tocar; quem tem raiva não.

### 4. Cadência

| `cadencia` | Uso |
|---|---|
| `1` (24 desenhos/s) | Impacto, giro rápido, água, plano de gala. Caro |
| `2` (12/s) | Atuação e ação principal |
| `3` (8/s) | Padrão de anime em conversa, gestos contidos |
| `4` (6/s) | Fundo vivo, respiração lenta |
| `0` | Parado. Combine com *uma* coisa viva: cabelo, luz, respiração |

Misturar cadências no mesmo plano é normal (rosto em 3, cabelo em 2, câmera em 1). Câmera em movimento com personagem em 3 pode tremer: use 2 ou acompanhe a direção.

### 5. Espaçamento e peso

- **Desaceleração**: desenhos mais próximos no fim. "Desacelera nos últimos 8 quadros" é instrução; "suave" não é.
- **Peso**: o corpo se prepara antes do pesado e chega antes do leve. Objeto pesado: quadril primeiro, objeto atrasa 4 a 6 quadros.
- **Arcos**: articulação viva faz curva. Linha reta é soco, máquina ou decisão.
- **Sobreposição**: cabelo e tecido atrasam 3 a 6 quadros e passam do ponto antes de voltar.
- **Impacto**: 1 a 2 quadros de borrão, contato, 2 a 4 quadros parados, reação.

### 6. Vida contida

Em plano parado, escolha **uma** ação secundária, nunca cinco: respiração (ciclo de 60 a 90 quadros, amplitude mínima), dedo que ajeita, fio solto. Tudo mexendo ao mesmo tempo anula tudo.

### 7. Boca e fala

Anime usa de 3 a 5 formatos: fechada, entreaberta, aberta, "o", "e/i". Marque: fechada em P, B e M; aberta na sílaba forte; fecha 2 a 4 quadros depois do fim do som. Prepare a respiração 6 a 10 quadros antes da frase. Sobrancelha e cabeça marcam a palavra importante, não todas.

### 8. Orçamento de movimento

Some os desenhos por plano (`quadros ÷ cadencia`). Num episódio de 22 minutos, escolha de 3 a 5 planos de gala; o resto economiza para pagar por eles. Se tudo está em `1`, nada é especial.

## Exemplo

**Fraco:** "Nara pega o guarda-chuva com um movimento fluido e realista."

**Forte** (plano de 4 s, 96 quadros):

| Quem | Quadros | Cad. | Descrição |
|---|---|---|---|
| Nara | 0–14 | 2 | Mão sai da ficha em arco baixo, dedos à frente do pulso, velocidade de tarefa |
| Nara | 14–22 | 1 | Freia: os 8 quadros percorrem o que antes levava 2 |
| Nara | 22–52 | 0 | Para a dois dedos do cabo. Ombro continua subindo com o ar preso |
| Nara | 52–64 | 2 | Indicador toca sozinho, testa a marca de dente, sobe um dente por vez |
| Nara | 64–96 | 3 | Mão fecha de fora para dentro, mindinho por último; peso do corpo vem para o balcão |
| Guarda-chuva | 70–96 | 2 | Tecido atrasa 4 quadros, solta duas gotas nos quadros 78 e 88 |

A parada de 30 quadros é o centro. A mão fecha devagar porque pegar é admitir.

## Critérios de qualidade

- [ ] Todo personagem em quadro tem algo próprio, nem que seja respirar
- [ ] Tempos cabem na duração do plano
- [ ] Cada ação importante tem antecipação e acomodação
- [ ] O fim da pose bate com o começo da próxima (mão, apoio, direção)
- [ ] Existe contraste entre rápido, lento e parado
- [ ] Mudança de objeto na mão descrita com contato visível
- [ ] Planos de gala são poucos e justificados
- [ ] Descrição verificável: um animador saberia o que desenhar

## Entrega

Bloco `animacao` de todos os planos, estimativa de desenhos por cena e lista de planos de gala. Se a ação não cabe no tempo, abra AJUSTE para a 02 com a duração necessária. Não espreme: movimento espremido é a causa mais comum de animação dura.
