# Relatório do teste

**O que foi feito:** produção simulada da cena EP01_C04 de "A Sexta Pessoa" (13 planos, 70 s), com história diferente da usada nos exemplos das Skills. Resultado legível em `projeto/folhas/EP01_C04.md`.

**Como foi feito:** o mesmo Claude que escreveu as Skills seguiu as etapas e avaliou o resultado. Isso acha falhas de processo, mas não substitui um leitor independente.

## Falhas encontradas na versão 1 da cena

| # | Falha | Achada por | Correção na cena | Melhoria no sistema |
|---|---|---|---|---|
| 1 | Polegar termina azul sem causa registrada | Script | Mudança registrada no P12 | Já coberto |
| 2 | Fala "lenta" de Celeste a 3,5 palavras/s | Script | 2,0 s → 2,8 s | 06 manda comparar número e direção |
| 3 | Dora esfrega o papel com a mão que segurava o cotonete | Leitura | Ela larga o cotonete no copo (P06) | Campos `mao` e `objeto`; script confere |
| 4 | Água azul no P08 sem nada que a causasse | Leitura | O cotonete escondido tinge a água: o gesto de esconder a denuncia | 09: "efeito sem causa" |
| 5 | Sol some em segundos de cena contínua | Leitura | Cena começa na última faixa de sol | 04 e 09: tempo real da luz |
| 6 | Mão de Dora some no detalhe da xícara (P10) | Leitura | Dedos entram em quadro e apertam a foto | 09: mão apoiada que some |
| 7 | Pires citado sem existir no registro | Leitura | Virou colher | 09: objeto sem ID |
| 8 | Conclusão do mistério com 2 pistas, não 3 | Leitura | Calendário com dia circulado (P02) | 07: tabela conclusão → três pistas |

O script achou 2 de 8. A correção 4 deixou a cena melhor do que era. A falha 3 agora é detectada pelo script, *desde que* `mao` seja preenchido.

## Teste do validador

`python teste/testar_validador.py`: 24 defeitos injetados, um por vez, mais 2 casos corretos que não podem gerar alarme. Resultado: **26 de 26**.

## Nota da cena v2 (rubrica da Skill 10)

| Critério | Nota | Prova |
|---|---|---|
| História e emoção | 8 | P10: a avó cobre o rosto outra vez, com carinho |
| Personagem | 8 | Celeste serve comida quando mente |
| Diálogo | 9 | "E eu não sei contar os meus?" é verdade e mentira |
| Mistério | 8 | A frase e a xícara mudam de sentido na segunda vez |
| Decupagem | 8 | P10 repete a composição do P01 |
| Arte e luz | 8 | O círculo da lupa vira o círculo da xícara |
| Movimento | 7 | Bom nas mãos; P09 tem duas ações disputando atenção |
| Atuação | 8 | P08: o sorriso fica e o café para |
| Som | 8 | A mesma dobradiça na entrada e na saída |
| Continuidade | 9 | 0 erros e 0 avisos no validador |
| **Média** | **8,1** | **Aprovada** |

**Pontos fracos que ficaram:** o P13 junta polegar e pote de modo um pouco explícito; a média de 5,4 s por plano é contemplativa e pode pesar num público de ação; a legenda "cinco" só é citada no P09, então o P04 depende de o público ter contado no P01.

## Não testado

- Geração real de imagem, vídeo, voz ou música (gasta créditos do usuário)
- Continuidade num episódio inteiro; entre cenas, só com uma segunda cena curta criada para o teste
- Ativação automática de cada Skill a partir de pedidos espontâneos
- Envio dos arquivos pela tela de instalação do Claude
- Avaliação por pessoas ou por outro avaliador independente
