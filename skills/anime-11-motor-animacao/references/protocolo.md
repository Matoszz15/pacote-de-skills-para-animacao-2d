# Protocolo do Estúdio

Este arquivo é idêntico nas 11 Skills. É ele que permite que uma Skill continue o trabalho da outra sem perder nada.

**Índice:** 1. Equipe e ordem · 2. Arquivos · 3. IDs · 4. Registro · 5. Ficha de cena · 6. Regras de cada campo · 7. Passagem de bastão · 8. O que as ferramentas fazem de verdade

---

## 1. Equipe e ordem de trabalho

| # | Skill | É dona de (só ela altera) |
|---|---|---|
| 01 | anime-01-roteirista | bíblia, arcos, escaleta, roteiro, texto das falas |
| 02 | anime-02-storyboard | divisão em planos, `duracao_s`, `quadro`, `transicao` |
| 03 | anime-03-personagens | fichas PER, figurinos, lista de expressões |
| 04 | anime-04-arte-cenarios | fichas LOC e OBJ, luzes, paleta, bloco `arte` |
| 05 | anime-05-animacao | bloco `animacao` |
| 06 | anime-06-atuacao-dialogos | bloco `atuacao`, tempo/intenção/voz das falas |
| 07 | anime-07-suspense-misterio | pistas, mapa de informação, bloco `misterio` |
| 08 | anime-08-som-musica | temas MUS, bloco `som` |
| 09 | anime-09-continuidade | estados (`estado_inicial`, `mudancas_estado`, `estado_final`) e relatório |
| 10 | anime-10-producao-qualidade | briefing, portões, notas, decisão final |
| 11 | anime-11-motor-animacao | código da cena, modelo animado do personagem, MP4 (não altera a ficha; pede AJUSTE) |

Ordem padrão, com quatro portões de aprovação:

```
10 briefing → 01 história ⇄ 07 mistério ──► PORTÃO 1 (história)
→ 03 personagens + 04 arte ──────────────► PORTÃO 2 (visual)
→ 02 planos → 06 atuação → 05 animação → 08 som
→ 09 continuidade ───────────────────────► PORTÃO 3 (cena integrada)
→ 10 controle de qualidade ──────────────► PORTÃO 4 (entrega)
```

06 vem antes de 05 porque o movimento nasce da intenção. O animador precisa saber *por que* a mão hesita antes de decidir em quantos quadros ela hesita.

Se o usuário pedir só uma etapa, faça só essa etapa. Quando faltar material de uma etapa anterior, use o que ele deu, preencha o mínimo com suposições marcadas `[SUPOSIÇÃO]` e siga. Não obrigue ninguém a passar pelo pipeline inteiro para receber um storyboard.

## 2. Arquivos do projeto

```
<projeto>/
├── registro.json            IDs oficiais: a fonte da verdade
├── biblia.md                premissa, tema, mundo, arcos, tom
├── producao.md              briefing, portões, decisões, pedidos de ajuste
├── misterio.md              verdade completa e mapa de pistas (contém spoilers)
├── personagens/PER-XXX.md
├── arte/estilo.md, LOC-XXX.md, OBJ-XXX.md
├── som/temas.md
├── roteiro/EP01.md
└── cenas/EP01_C03.json      uma ficha por cena, com todos os planos
```

Sem acesso a arquivos (conversa simples), mantenha as mesmas estruturas dentro da conversa e reapresente o registro atualizado ao final de cada etapa. Entre conversas diferentes nada é lembrado automaticamente: peça ao usuário o `registro.json` e a última ficha de cena antes de continuar um projeto.

## 3. IDs

| Item | Formato | Exemplo |
|---|---|---|
| Episódio, cena, plano | `EP01_C03_P07` | numeração sem buracos dentro da cena |
| Personagem | `PER-NOME` | `PER-NARA` |
| Figurino | `F1`, `F2` | definido na ficha do personagem |
| Expressão | `MAIUSCULAS_COM_TRACO` | `CONTIDA`, `SUSTO_ENGOLIDO` |
| Local e luz | `LOC-NOME` e `L1`, `L2` | `LOC-GUICHE` com luz `L2` |
| Objeto | `OBJ-NOME` | `OBJ-GUARDACHUVA` |
| Pista ou pergunta | `PISTA-01` | registrada em `misterio.md` |
| Tema musical | `MUS-01` | `SILENCIO` é valor válido e é uma escolha |

IDs não têm acento e nunca mudam depois do Portão 1. Se algo não tem ID, ele não existe para o resto da equipe. É assim que objetos somem entre episódios.

## 4. registro.json

```json
{
  "titulo": "Chuva de Ontem",
  "fps": 24,
  "personagens": {
    "PER-NARA": {
      "nome": "Nara Veiga",
      "figurinos": ["F1"],
      "expressoes": ["CONTIDA", "ATENTA", "SUSTO_ENGOLIDO"]
    }
  },
  "locais": {"LOC-GUICHE": {"nome": "Guichê de Achados e Perdidos", "luzes": ["L1", "L2"]}},
  "objetos": {"OBJ-GUARDACHUVA": {"nome": "Guarda-chuva infantil amarelo", "unico": true}},
  "pistas": {
    "PISTA-01": {
      "tipo": "pista",
      "resumo": "O guarda-chuva está molhado e não chove há 41 dias",
      "plantar": "EP01_C03_P01",
      "pagar": "EP04_C06_P02"
    }
  },
  "temas": {"MUS-01": "Tema de Téo"}
}
```

`tipo` da pista: `pista` (verdadeira), `falsa` (pista falsa honesta) ou `pergunta` (questão aberta). `unico: true` significa que só existe um exemplar, portanto não pode estar em duas mãos.

## 5. Ficha de cena

Cada Skill preenche a sua camada no mesmo arquivo. Exemplo completo com um plano:

```json
{
  "id": "EP01_C03",
  "titulo": "O item 4417",
  "versao": 1,
  "linha_temporal": "presente",
  "duracao_alvo_s": 5,
  "local": "LOC-GUICHE",
  "luz": "L2",
  "hora": "22h47",
  "dramaturgia": {
    "objetivo": "Nara quer fechar o turno e ir embora",
    "conflito": "O último objeto do dia não pode existir",
    "virada": "Ela reconhece o guarda-chuva do irmão",
    "valor_entrada": "controle",
    "valor_saida": "vertigem"
  },
  "estado_inicial": {
    "PER-NARA": {"figurino": "F1", "mao_dir": null, "mao_esq": null, "marcas": "curativo no polegar esquerdo"},
    "OBJ-GUARDACHUVA": {"lugar": "balcão", "condicao": "molhado"}
  },
  "planos": [
    {
      "id": "P01",
      "duracao_s": 5,
      "quadro": {
        "enquadramento": "plano detalhe",
        "angulo": "levemente alto",
        "lente": "longa, fundo comprimido",
        "movimento": "fixa",
        "composicao": "Guarda-chuva na diagonal; a poça avança até a borda da ficha de papel",
        "direcao_tela": {"PER-NARA": "D"}
      },
      "personagens": ["PER-NARA"],
      "acao": "Uma gota cai da ponta do tecido. A mão de Nara entra pela esquerda e para a dois dedos do cabo.",
      "atuacao": [
        {"quem": "PER-NARA", "expressao_de": "CONTIDA", "expressao_para": "ATENTA",
         "gatilho": "percebe a água", "corpo": "Só a mão em quadro: os dedos abrem para pegar e congelam", "olhar": "fora de quadro"}
      ],
      "dialogo": [],
      "animacao": [
        {"quem": "OBJ-GUARDACHUVA", "inicio_q": 0, "fim_q": 30, "cadencia": 1, "descricao": "Gota estica, solta e cai; coroa na poça em 5 desenhos"},
        {"quem": "PER-NARA", "mao": "dir", "objeto": null, "inicio_q": 40, "fim_q": 72, "cadencia": 2, "descricao": "Mão direita entra em arco, desacelera nos últimos 8 quadros"},
        {"quem": "PER-NARA", "inicio_q": 72, "fim_q": 120, "cadencia": 0, "descricao": "Parada; só o indicador treme uma vez no quadro 96"}
      ],
      "arte": {
        "luz": "L2: fluorescente fria de cima, abajur quente à direita",
        "cor": "Amarelo do tecido é a única cor saturada",
        "fundo": "Balcão de fórmica riscada, carimbo e ficha 4417",
        "efeitos": "Reflexo da lâmpada treme na poça"
      },
      "som": {
        "ambiente": "Zumbido da fluorescente, estação vazia",
        "foley": [{"t": 1.2, "som": "Gota na fórmica, seca e próxima"}],
        "musica": "SILENCIO",
        "observacao": "A gota é o som mais alto do plano"
      },
      "misterio": [{"id": "PISTA-01", "acao": "plantar"}],
      "mudancas_estado": [],
      "transicao": "corte seco"
    }
  ],
  "estado_final": {
    "PER-NARA": {"figurino": "F1", "mao_dir": null, "mao_esq": null, "marcas": "curativo no polegar esquerdo"},
    "OBJ-GUARDACHUVA": {"lugar": "balcão", "condicao": "molhado"}
  }
}
```

A história "Chuva de Ontem" existe só para ilustrar o formato. Nunca leve nomes, objetos ou situações dela para o projeto do usuário.

## 6. Regras dos campos

- **`direcao_tela`**: para onde o corpo aponta *na tela*: `E`, `D`, `C` (de frente) ou `X` (de costas). Trocar E por D entre dois planos seguidos exige `"justificativa_eixo"` no `quadro`, senão o espectador se perde.
- **Falas** (`dialogo`): `{"quem", "fala", "inicio_s", "fim_s", "intencao", "subtexto", "voz"}`. Os tempos contam a partir do início do plano. Quem fala sem aparecer leva `"fora_de_quadro": true`. Fala atropelando fala leva `"sobreposto": true`.
- **Ritmo da fala**: em português, 2 a 3 palavras por segundo soa natural. Acima de 3 é pressa intencional; acima de 3,6 é impraticável.
- **`animacao`**: tempos em quadros. `cadencia` é quantos quadros cada desenho fica na tela: `1` (24 desenhos/s), `2` (12), `3` (8), `4` (6), `0` (desenho parado). Movimento de câmera entra com `"quem": "CAMERA"`; ambiente, com `"quem": "FUNDO"`. Quando uma mão faz algo que importa, acrescente `"mao": "dir"` ou `"esq"` (a mão do personagem) e `"objeto"`: o que ela segura, ou `null` se está vazia. É assim que se descobre que alguém usa uma mão ocupada.
- **`atuacao`**: uma entrada para cada personagem em quadro. `expressao_de` continua a `expressao_para` anterior do mesmo personagem. Se mudou fora de quadro, use `"salto": "motivo"`. Mais de uma mudança no mesmo plano: uma entrada para cada, em ordem.
- **Estados**: toda mudança visível (pegou, largou, molhou, rasgou, machucou, acendeu) vira `{"alvo", "campo", "de", "para", "motivo"}` em `mudancas_estado`. Objeto largado muda também de `lugar`. O `estado_inicial` da próxima cena repete o `estado_final` da anterior, ou explica a diferença em `"elipse": [{"alvo", "campo", "motivo"}]`.
- **`linha_temporal`**: `presente`, `flashback-2017` etc. O estado só é comparado dentro da mesma linha.
- **Pistas**: `acao` é `plantar`, `reforcar`, `despistar` ou `pagar`.

## 7. Passagem de bastão

Ao terminar a sua camada, feche com:

```
ENTREGA: <arquivo ou bloco> v<n>
DECISÕES TRAVADAS: o que as próximas etapas não devem mudar
EM ABERTO: suposições e dúvidas
PRÓXIMA: <skill> precisa de <o quê>
```

Encontrou problema na camada de outra Skill? Não conserte em silêncio, porque a dona da camada perderia o controle do que ela decidiu. Registre em `producao.md`:

```
AJUSTE-07 | de 05 para 02 | EP01_C03_P04 | 1,5 s não comporta a virada de cabeça e a fala | proposta: 2,5 s | status: aberto
```

Quando o mesmo Claude está fazendo todos os papéis, resolva o ajuste trocando de papel conscientemente: aplique, aumente `versao`, marque `resolvido` e releia as camadas que dependiam daquele dado.

## 8. O que as ferramentas fazem de verdade

- **Claude sozinho** escreve, planeja, calcula tempos, confere consistência e, onde houver execução de código, cria arquivos, SVG e animatics simples em HTML. Ele não desenha quadro a quadro, não grava voz e não compõe áudio sem uma ferramenta que faça isso.
- **Verificar imagem, vídeo e som**: Claude consegue analisar imagens. Vídeo, só por quadros extraídos ou por uma ferramenta de análise. Áudio, só por transcrição ou medição. Nunca diga que "assistiu" ou "ouviu" algo que não passou por um desses caminhos.
- **Geração de imagem, vídeo, voz e trilha** depende de conectores ativos na conta do usuário. Antes de prometer, confira quais ferramentas existem na sessão e leia a descrição delas. Duração, resolução, número de referências e preço mudam por modelo. Se não houver nenhuma, entregue o pacote de produção e os prompts prontos para o usuário levar à ferramenta dele.
- **Créditos**: geração costuma ser paga. Consulte o custo quando a ferramenta permitir e peça autorização antes de gerar lotes ou vídeo.
- **Limites dos geradores**: não garantem o mesmo rosto entre clipes, não obedecem a contagem exata de quadros, erram mãos, texto em cena e lateralidade. A ficha é o alvo; o resultado gerado precisa ser comparado com ela.
- Não invente botões, comandos, parâmetros nem integrações. Se não sabe se existe, diga que não sabe.
