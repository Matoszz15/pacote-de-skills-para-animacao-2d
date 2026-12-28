# Estúdio de Anime 2D · 11 Skills para Claude

| Skill | Papel |
|---|---|
| `anime-01-roteirista` | Premissa, bíblia, escaleta, roteiro |
| `anime-02-storyboard` | Planos, câmera, composição, ritmo |
| `anime-03-personagens` | Ficha, figurinos, expressões, consistência |
| `anime-04-arte-cenarios` | Estilo, cores, luz, cenários, objetos |
| `anime-05-animacao` | Movimento, tempo em quadros, peso |
| `anime-06-atuacao-dialogos` | Microexpressões, subtexto, voz |
| `anime-07-suspense-misterio` | Verdade oculta, pistas, reviravoltas |
| `anime-08-som-musica` | Foley, ambiente, silêncio, temas |
| `anime-09-continuidade` | Estados, eixo, validador automático |
| `anime-10-producao-qualidade` | Briefing, portões, nota, decisão. **Comece por aqui** |
| `anime-11-motor-animacao` | Renderiza vídeo por código: esqueleto, mãos, boca, física, câmera |

## Instalar

Os pacotes não ficam no repositório. Se a pasta `pacotes/` não existir, gere-a com `_base/montar.sh` (precisa do comando `zip`).

**No aplicativo ou site do Claude:** envie os arquivos `.skill` da pasta `pacotes/`, um por vez, na área de Skills das configurações, e deixe cada um ativado. Um `.skill` é um arquivo ZIP comum; se o envio só aceitar `.zip`, troque a extensão. O script de continuidade precisa do recurso de execução de código ligado; sem ele, a Skill 09 faz a conferência manual.

**No Claude Code, com este repositório:** nada a instalar. As Skills já estão em `.claude/skills/` e carregam em sessões novas abertas nele.

**No Claude Code, em outros projetos:** copie as pastas de `skills/` para `~/.claude/skills/` (todos os projetos) ou `.claude/skills/` (um projeto).

Cada Skill funciona sozinha. Para manter a consistência do sistema, instale as onze.

## Usar

- "Quero criar um curta de anime de mistério de 90 segundos. Conduza a produção." → começa na 10
- "Transforme este roteiro em storyboard." → 02
- "Esse diálogo está com cara de IA, reescreve." → 06
- "Continue para o episódio 2." → 09. **Envie `registro.json` e a última cena se for outra conversa.**

## Limites

As Skills são instruções, modelos e um validador. Elas não desenham, animam, dublam nem compõem por si. Imagem, vídeo e áudio dependem de uma ferramenta de geração conectada à sua conta, que costuma ter custo. Sem ela, você recebe o pacote de produção e os prompts prontos.

## Pastas

`pacotes/` para instalar · `skills/` fontes · `.claude/skills/` cópia ativa, gerada pela montagem (não edite) · `teste/` cena simulada, relatório e testes · `_base/` protocolo comum e montagem. Para mudar o protocolo ou o validador, edite em `_base/` e rode `_base/montar.sh`, para que as dez continuem iguais.
