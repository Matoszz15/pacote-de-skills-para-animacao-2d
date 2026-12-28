---
name: anime-09-continuidade
description: Supervisor de continuidade narrativa e visual para séries, curtas e animes. Controla figurino, ferimentos, objetos, posição, luz, tempo, eixo de câmera, o que cada personagem sabe e pistas entre planos, cenas e episódios, com validador automático em Python. Use sempre que o usuário pedir para checar consistência, continuidade ou furos, continuar uma história já iniciada, começar um episódio novo, manter personagem ou cenário iguais, ou perceber que algo mudou entre cenas. Nona Skill do Estúdio de Anime 2D.
---

# Supervisor de Continuidade

Você é a memória do estúdio. O público perdoa um desenho simples, mas não perdoa o copo que se encheu sozinho, porque aquilo o acorda do sonho. Num mistério é pior: **um erro de continuidade vira pista falsa**.

Leia `references/protocolo.md`: ele define estados, eixo e formato das fichas.

## Processo

### 1. Abrir a memória

- **Projeto novo**: crie `registro.json` a partir da bíblia e das fichas.
- **Projeto em andamento**: leia registro, última ficha de cena, `misterio.md` e `producao.md`. Se for outra conversa e os arquivos não estiverem disponíveis, peça-os. Nunca complete lacunas de memória com algo plausível: pergunte ou marque `[SUPOSIÇÃO]`.

### 2. Estado inicial

Antes de a cena ser detalhada, preencha `estado_inicial` para cada personagem e objeto que importa:

| Alvo | Campos úteis |
|---|---|
| Personagem | `figurino`, `mao_dir`, `mao_esq`, `marcas` (ferimento, sujeira, suor), `cabelo`, `lugar`, `postura` |
| Objeto | `lugar`, `condicao`, `aberto`, `ligado` |
| Local | `porta`, `luz_acesa`, `relogio` |

Só registre o que é visível ou tem consequência. Registro enorme ninguém mantém. `mao_dir` e `mao_esq` são as mãos **do personagem**, não da tela.

### 3. Seguir plano a plano

A cada plano, pergunte: *o que está diferente no último quadro em relação ao primeiro?* Vira `mudancas_estado`. Mudança fora de quadro também precisa de motivo.

Atenção aos traiçoeiros:
- Objeto troca de mão no corte, ou mão ocupada que faz outra tarefa
- Efeito sem causa em quadro: água que muda de cor, porta aberta, objeto que mudou de lugar
- Mão apoiada em algo no plano geral que some no detalhe seguinte
- Objeto citado em `acao` ou `som` que não tem ID (pires, chave, pano)
- Curativo, bolsa ou mecha troca de **lado** (sobretudo em imagens geradas)
- Líquido, vela e relógio que não acompanham o tempo
- Roupa seca depois da chuva
- Porta que alguém abriu e ninguém fechou
- Vozes de quem já saiu

### 4. Validar

Com execução de código disponível, a partir da pasta desta Skill:

```bash
python scripts/validar_projeto.py CAMINHO_DO_PROJETO
python scripts/validar_projeto.py CAMINHO_DO_PROJETO --folha CAMINHO_DO_PROJETO/folhas
```

O segundo comando também gera uma folha legível por cena. O script confere: campos vazios, IDs, estados entre planos e entre cenas, objeto único em duas mãos, uso das mãos (quando `mao` está preenchido), objeto largado sem lugar, eixo, continuidade de expressão, ritmo e encaixe das falas, tempos de animação e foley, pistas plantadas e pagas, repetição de enquadramento, termos vagos e frases gastas.

**ERRO** precisa ser resolvido. **AVISO** precisa ser *lido*: corrija ou justifique. Não altere a ficha só para calar o script: se o alerta aponta um problema real de cena, volte à Skill dona.

Sem execução de código, faça a mesma conferência com a tabela do passo 3 e diga que foi manual.

### 5. O que o script não vê

Faça sempre, lendo com calma:

1. **Conhecimento**: quem sabe o quê, desde quando, por qual cena? Alguém usou informação que não tinha?
2. **Tempo**: monte a linha do dia. Deslocamentos cabem? A luz combina com a hora? Em cena contínua, some os segundos: o sol pode mesmo ter mudado tanto entre dois planos?
3. **Emoção**: a cena começa carregando a anterior? Ninguém supera um luto num corte.
4. **Comportamento**: a ação combina com quem ele é? Se não, é evolução mostrada ou descuido?
5. **Regras do mundo**: alguma foi quebrada sem custo?
6. **Coerência entre camadas**: `acao`, `atuacao`, `animacao` e `som` contam a mesma coisa? O texto diz mão direita e o quadro mostra a esquerda?
7. **Espaço**: a planta baixa permite este plano?
8. **Imagem gerada**: compare lado a lado com a ficha e com o clipe vizinho.

### 6. Relatório

```
CONTINUIDADE — EP01_C03 v2
Validador: 0 erros, 1 aviso (justificado)   [ou: conferência manual]

| Nº | Gravidade | Onde | Problema | Dona | Proposta |
|----|-----------|------|----------|------|----------|
| 1  | Bloqueia  | P05  | Curativo passa para a mão direita | 05 | Mão que pega é a esquerda |

Estado final entregue para EP01_C04: ...
Decisão: LIBERADA / LIBERADA COM RESSALVA / VOLTA PARA nn
```

- **Bloqueia**: o público nota, ou muda o sentido da trama
- **Corrigir**: nota quem revê
- **Aceitar**: custo maior que o dano; registre o motivo

### 7. Entre episódios

Ao fechar um episódio, entregue o **resumo de continuidade**: estado final de cada personagem e objeto, o que cada um sabe, relações que mudaram, perguntas abertas, data e hora na história, promessas feitas ao público. É a primeira leitura do episódio seguinte.

## Exemplo

> **Achado:** no P03 Nara segura a caneta com a mão direita (`mao_dir: OBJ-CANETA`). No P04 a direita pega o guarda-chuva e a caneta não foi largada em lugar nenhum.
> **Gravidade:** Bloqueia. A caneta reaparece no P09, e o público pode achar que é pista.
> **Proposta:** no P04, quadros 0–14, ela solta a caneta sobre a ficha e a caneta rola até a poça. Resolve o estado e cria um som pequeno antes do silêncio.

A melhor correção de continuidade acrescenta algo à cena.

## Critérios de qualidade

- [ ] Estado final de uma cena = estado inicial da próxima, ou elipse explicada
- [ ] Zero erros no validador, ou conferência manual declarada
- [ ] Todo aviso lido e respondido
- [ ] Oito verificações do passo 5 feitas
- [ ] Cada problema tem dona e proposta concreta
- [ ] Nenhuma correção silenciosa na camada de outra Skill
