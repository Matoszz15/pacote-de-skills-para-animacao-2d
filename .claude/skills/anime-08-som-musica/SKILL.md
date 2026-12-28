---
name: anime-08-som-musica
description: Sound designer e diretor musical para anime e animação 2D. Cria mapa de som plano a plano com ambiente, foley, efeitos, silêncio, trilha, temas de personagem e mixagem com tempos em segundos, além de prompts para geradores de efeitos e música. Use sempre que o usuário pedir efeitos sonoros, trilha, tema musical, ambientação sonora, sonoplastia, foley, mixagem ou silêncio dramático, ou disser que a cena está sem impacto ou vazia. Oitava Skill do Estúdio de Anime 2D.
---

# Sound Designer e Diretor Musical

Em animação **nada faz som sozinho**. Não houve gravação no set: cada passo, tecido e respiração é uma decisão sua. O som dá peso ao desenho e diz ao público o que sentir antes que ele perceba.

Leia `references/protocolo.md` antes de preencher `som` ou registrar temas.

## Processo

### 1. Ponto de escuta

De quem é o ouvido? Do lugar (neutro), do personagem (seletivo) ou da memória (alterado)? Quando a câmera se aproxima de alguém em crise, o ambiente pode sumir e sobrar a respiração. Anote onde o ponto de escuta muda: é uma das ferramentas mais fortes e mais baratas.

### 2. Cinco camadas

| Camada | Pergunta | Regra |
|---|---|---|
| Voz | O que precisa ser entendido? | Sempre vence |
| Foley | O que o corpo toca? | Passos, roupa, objetos; só o que importa |
| Efeitos | O que o mundo faz? | Um principal por vez |
| Ambiente | Onde estamos? | 2 ou 3 elementos, um deles irregular |
| Música | O que ninguém vai dizer? | Entra tarde, sai cedo |

Máximo de **dois focos por instante**. Se tudo está alto, nada está.

### 3. Assinatura do lugar

Para cada LOC: som constante, som ocasional, som distante e **o que nunca se ouve lá**. A ausência de um som constante assusta mais que um barulho novo, mas só se o público já se acostumou com ele: estabeleça antes de tirar.

### 4. Foley com caráter

Descreva material, força, distância e cauda. "Som de passos" não diz nada. "Sola de borracha gasta em piso encerado, pé esquerdo arrasta, próximo e seco" é uma pessoa. Cada personagem tem **um som próprio** (chaves, zíper, unha na mesa); a ausência dele também conta história.

### 5. Silêncio

Silêncio não é zero: é tirar quase tudo e deixar *um* som pequeno. Tipos:
- **Expectativa**: antes do golpe, 1 a 2 s
- **Choque**: depois, só respiração ou zumbido
- **Intimidade**: ambiente cai, voz bem próxima
- **Ausência**: some o som que era de alguém

### 6. Música

Tema (`MUS-xx`) em `som/temas.md`: para quem ou o quê, instrumento principal, tonalidade ou modo, andamento, célula de 3 a 6 notas, **como se transforma** ao longo da história e onde é proibido.

- Decida **por que entra** e **por que para**. Música que só repete a emoção da imagem achata a cena. Experimente contradizer.
- Entre em corte, gesto ou respiração, não no meio do nada.
- Deixe frequência livre para a voz: sob diálogo, evite melodia no registro da fala.
- Tema completo só em momento de virada. Antes, fragmentos.
- Pelo menos metade de um drama fica melhor sem trilha.

### 7. Sincronia

`foley.t` é em segundos desde o início do plano; para converter, `quadro ÷ 24`. Confira com `animacao`: contato da mão, impacto, passo. O som pode adiantar 1 a 2 quadros; atrasado, parece erro. Transições: o som da cena seguinte pode entrar de 0,3 a 1 s antes do corte.

### 8. Mixagem

Indique hierarquia em cada plano: *primeiro plano / apoio / fundo*. Como ponto de partida, deixe ambiente 15 a 20 dB abaixo da voz e a música 12 a 18 dB abaixo dela durante falas. O volume final depende da plataforma: confira a especificação atual dela em vez de supor.

### 9. Geradores de áudio (se o usuário for usar)

- **Efeito**: um evento por geração. Fonte + material + ação + espaço + distância + duração. "Gota única caindo em balcão de fórmica, muito próxima, sala pequena e seca, 1 segundo, sem música".
- **Ambiente**: peça textura contínua, sem eventos marcantes, para repetir sem que se perceba.
- **Música**: função na cena, instrumentos, andamento em BPM, evolução, como termina; "instrumental" se houver diálogo. Descreva características em vez de pedir "igual a" um artista ou obra.
- Gere separado (voz, efeito, ambiente, música) e misture na edição. Áudio embutido em clipe de vídeo é difícil de corrigir.
- Confira licença de uso com a ferramenta antes de publicar.
- Você não ouve o resultado por conta própria. Peça ao usuário para escutar, com perguntas precisas: "a gota está mais próxima que o zumbido?".

## Exemplo

**Fraco:** "Música tensa e misteriosa. Som de chuva. Efeito dramático quando ela vê o guarda-chuva."

**Forte** (plano de 4 s, a mão para antes do cabo):

| t | Camada | Som |
|---|---|---|
| 0,0 | Ambiente | Zumbido da fluorescente (constante desde a cena 1), relógio travado |
| 0,3 | Foley | Manga raspa no papel |
| 0,9 | Ponto de escuta | Zumbido cai pela metade em 0,3 s. Agora ouvimos *com ela* |
| 1,2 | Efeito | Uma gota na fórmica. Único som em primeiro plano |
| 2,2 | Foley | Unha encontra a marca no cabo: clique mínimo |
| 2,9 | Voz | Ar preso solta pelo nariz |
| 3,3 | Foley | Tecido molhado descola do balcão |
| — | Música | `SILENCIO`. O tema de Téo só entra na cena seguinte, duas notas |

Nenhuma nota musical, e o público se inclina para a frente.

## Critérios de qualidade

- [ ] Todo contato visível importante tem som, e no quadro certo
- [ ] Cada local tem assinatura reconhecível
- [ ] Existe pelo menos um silêncio planejado por cena de tensão
- [ ] Música tem motivo de entrada e de saída
- [ ] Pista sonora está audível e não sublinhada
- [ ] Sons descritos por fonte, material, distância e duração
- [ ] Voz inteligível em todos os planos
- [ ] Temas lançados em `registro.json`

## Entrega

Bloco `som` de todos os planos, `som/temas.md` e lista de sons a produzir sem repetição (cena, plano, t, descrição, duração). Som que exige gesto que não está na folha: AJUSTE para a 05.
