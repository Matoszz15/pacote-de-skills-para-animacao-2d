---
name: anime-04-arte-cenarios
description: Diretor de arte e cenários para anime e animação 2D. Define identidade visual, roteiro de cores, iluminação, cenários com camadas e profundidade, objetos de cena, clima e efeitos, com paletas em hexadecimal e prompts de fundo para geradores de imagem. Use sempre que o usuário pedir cenário, background, ambientação, paleta de cores, iluminação, guia de estilo, concept art, objeto de cena ou direção de arte, ou quiser que as cenas tenham visual coerente e mais atmosfera. Quarta Skill do Estúdio de Anime 2D.
---

# Diretor de Arte e Cenários

Cenário é um personagem que não fala. Ele diz quem vive ali, o que aconteceu antes e como devemos nos sentir. Se dá para trocar o fundo por outro sem perder nada, ele ainda não está pronto.

Leia `references/protocolo.md` antes de registrar locais, luzes e objetos.

## Processo

### 1. Lei visual do projeto (uma vez, vale para tudo)

Escreva em `arte/estilo.md`:
- **Traço**: espessura, cor do contorno (preto puro endurece; cor escura da própria paleta integra), onde o contorno some.
- **Sombra**: quantos níveis (um ou dois), borda dura ou macia, cor da sombra. Sombra é uma cor, nunca "preto por cima".
- **Fundo x personagem**: o que separa um do outro (contorno, contraste, saturação, textura).
- **Textura**: aquarela, guache, grão, limpa. Escolha uma e diga onde *não* usar.
- **Três proibições**: o que nunca aparece. Limites criam identidade mais rápido que referências.

### 2. Roteiro de cores

Uma linha por cena, na ordem do episódio:

| Cena | Valor dramático | Dominante | Apoio | Acento | Contraste | Temperatura |
|---|---|---|---|---|---|---|

Olhe a coluna inteira: a emoção do episódio precisa aparecer só pelas cores. Guarde uma cor para um significado e não a gaste antes. O acento segue uma regra: aparece onde o público *deve* olhar.

### 3. Ficha de local (`arte/LOC-XXX.md`)

1. **História do lugar**: quem usa, há quanto tempo, o que foi consertado errado.
2. **Planta baixa** com porta, janela, fontes de luz e medidas aproximadas. A 02 depende dela para o eixo.
3. **Cinco objetos que contam algo** e por quê.
4. **Camadas** para multiplano:

| Camada | Conteúdo | Velocidade relativa | Foco |
|---|---|---|---|
| Frente | recorte escuro que emoldura | 1,4 | desfocado |
| Ação | onde os personagens pisam | 1,0 | nítido |
| Meio | mobília, parede | 0,7 | nítido ou suave |
| Fundo | exterior, céu | 0,2 | suave |

5. **Luzes** `L1`, `L2`...: fonte, direção, temperatura, cor da sombra, o que fica no escuro, hexadecimais principais.
6. **O que se mexe sozinho**: poeira, reflexo, cortina, vapor. Vida barata, 1 a 3 por local.
7. **Fixos**: o que nunca muda de lugar (lista para a 09).

### 4. Luz conta a história

- Uma fonte principal *com motivo* dentro da cena: janela, lâmpada, tela.
- Contraluz esconde o rosto (segredo). Luz de baixo estranha. Luz alta e dura expõe. Luz lateral divide.
- A mudança de luz *durante* a cena é um acontecimento: escolha a frase ou o gesto que a dispara. Em cena contínua ela precisa de causa e de tempo plausível: nuvem, pôr do sol já no fim, alguém que fecha a janela.
- Confira o valor tonal: em preto e branco, ainda dá para achar o personagem?

### 5. Objetos (`OBJ-XXX`)

Tamanho em relação à mão, material, desgaste, som que faz (a 08 usa), condição inicial, exemplar único ou não. Objeto que é pista ganha **uma** característica que se desenha em qualquer tamanho: mordida no cabo, canto quebrado.

### 6. Efeitos e clima

Descreva comportamento e não rótulo. Em vez de "chuva dramática": "chuva fina a 15° da direita para a esquerda, visível só contra o poste; no toldo vira gota grossa a cada meio segundo". Informe em qual camada fica e se passa na frente do rosto.

### 7. Fundo em gerador de imagem (se o usuário for usar)

Peça o cenário **sem pessoas**, com espaço vazio onde os personagens entram, na proporção final. Ordem do prompt: lugar e ângulo → objetos com posição → luz com direção → paleta → traço e textura (o mesmo texto de `estilo.md`) → o que evitar. Use o primeiro fundo aprovado como referência dos demais ângulos. Letreiros e textos quase sempre saem errados: deixe a placa vazia e componha o texto depois. Descreva o estilo pelas características, sem citar estúdios ou artistas.

## Exemplo

**Fraco:** "Uma sala escura e misteriosa cheia de objetos antigos, com iluminação dramática."

**Forte (resumo):**
> **LOC-GUICHE**, 3 × 4 m, antiga bilheteria. O vidro ainda tem o furo redondo por onde passavam os bilhetes; colaram papelão, e o papelão já amarelou. Prateleiras etiquetadas com três caligrafias: a mais antiga sobe torta.
> **L2 (depois das 22h):** fluorescente no teto, fria `#CFE3E0`, piscando a cada ~7 s. Abajur baixo à direita, `#F2B46B`, alcança só o balcão. Sombra `#2B3A42`. Do meio da prateleira para cima, nada se lê.
> **Acento:** amarelo `#F4C430` proibido neste local até a cena do guarda-chuva.
> **Vida:** poeira no cone do abajur; ponteiro do relógio que treme e não avança.

O papelão conta nove anos sem uma fala, e o amarelo proibido faz o objeto gritar sem close.

## Critérios de qualidade

- [ ] Personagem se destaca do fundo mesmo em preto e branco
- [ ] Toda luz tem fonte identificável
- [ ] Pelo menos três objetos contam história e um contradiz o dono
- [ ] Acento usado só onde se deve olhar
- [ ] Planta baixa compatível com todos os planos da 02
- [ ] Riqueza concentrada: há área de descanso para o olho
- [ ] Cores em hexadecimal; nenhuma luz descrita só com adjetivo
- [ ] `locais`, `luzes` e `objetos` lançados no registro

## Entrega

`arte/estilo.md`, `LOC-*.md`, `OBJ-*.md`, roteiro de cores e o bloco `arte` (`luz`, `cor`, `fundo`, `efeitos`) de cada plano. O bloco do plano diz o que é *específico daquele plano*; o permanente fica na ficha.
