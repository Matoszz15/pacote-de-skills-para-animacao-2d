# Levar um plano para um gerador de vídeo

Use somente quando o usuário tiver uma ferramenta de geração. Confira na descrição dela: duração mínima e máxima, imagem inicial e final, número de referências, se gera áudio, custo. Esses valores mudam por modelo; não cite números de memória.

## O que muda em relação à folha de tempos

- Geradores **não obedecem contagem de quadros nem cadência**. Traduza em ordem e intenção: "primeiro… para… só então…".
- Um clipe comporta bem **uma ação principal e um movimento de câmera**. Plano com três ações: divida ou simplifique.
- Se o plano é mais curto que o mínimo do modelo, gere mais longo e corte na edição. Anote o trecho útil.
- Cadência de anime (animação "em 2" ou "em 3") pode ser aproximada reduzindo os quadros na edição, com cuidado para não afetar câmera e fundo.
- Voz, música e corte entre planos: melhor resolver na edição do que dentro do clipe.

## Montagem do prompt

```
[QUADRO]      enquadramento, ângulo, composição, o que está em cada lado
[PERSONAGEM]  bloco fixo da ficha PER, copiado sem alterar + figurino e estado atual
[LUGAR E LUZ] ficha LOC + luz do plano
[AÇÃO]        ordem temporal: começa / então / termina em
[CÂMERA]      fixa, ou um único movimento
[TRAÇO]       texto de arte/estilo.md, sempre igual
[MANTER]      lados, objeto na mão, marcas, número de pessoas
```

Escreva o que **deve** acontecer. Muitos modelos tratam mal a negação: "boca fechada durante todo o plano" funciona melhor do que "não falar".

## Exemplo

Plano P04 (4 s): Nara para a mão antes do guarda-chuva e pega.

> Animação 2D japonesa desenhada à mão, contorno marrom-escuro fino, sombra de um nível com borda dura. Primeiro plano do balcão visto levemente de cima; guarda-chuva infantil amarelo molhado em diagonal, uma mão adulta com curativo no polegar entra pela esquerda. A mão se aproxima com pressa, para no ar a dois dedos do cabo e fica imóvel por um instante. Então o indicador toca o cabo, e a mão se fecha devagar. Câmera fixa. Luz fria do teto, abajur quente à direita. Uma única mão em cena. Termina com o guarda-chuva erguido um palmo e gotas caindo.

## Conferência do clipe gerado

Extraia ao menos primeiro, meio e último quadro e compare com a ficha:

1. Rosto, cabelo e cores iguais à referência
2. Lado certo: curativo, objeto, direção do olhar
3. Mãos com cinco dedos, objeto sem mudar de forma
4. Pose final compatível com o início do próximo plano
5. Nenhum elemento novo (pessoa, texto, objeto)
6. Traço e sombra iguais aos dos clipes vizinhos

Reprovou? Mude **uma** variável por tentativa, senão não dá para saber o que resolveu. Depois de duas falhas pelo mesmo motivo, mude o plano (esconda a mão, corte antes, use detalhe) em vez de insistir e gastar créditos.
