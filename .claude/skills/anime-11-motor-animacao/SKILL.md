---
name: anime-11-motor-animacao
description: Motor de animação 2D por código, gratuito, que renderiza MP4 de verdade em 1080p a 24 ou 30 FPS. Usa esqueleto, pele deformável, mãos 3D com dedos, cabeça que gira, molas em cabelo e tecido, boca sincronizada por fonema, câmera com profundidade e luz de cinema. Use sempre que o usuário quiser produzir, renderizar ou melhorar um vídeo animado por código, sem gastar créditos, pedir rigging, esqueleto, lip sync, movimento mais fluido, parallax, ou reclamar que a animação está parada ou parece slide. Décima primeira Skill do Estúdio de Anime 2D.
---

# Motor de Animação

Transforma a ficha da cena (01 a 09) em vídeo. Precisa de terminal, Node com Playwright/Chromium, FFmpeg e Python 3. `espeak-ng` é preciso para a boca por texto; Rhubarb, só para a boca a partir de voz gravada. Sem terminal, entregue o plano e diga que não houve renderização.

## Peças (`scripts/`)

| Arquivo | Faz |
|---|---|
| `motor.js` | Curvas de tempo, ossos, pele, IK, molas e fios, mão 3D, boca, camadas com profundidade, contorno de luz, brilho |
| `dora.js` | Personagem-modelo. Copie a estrutura para criar outro; não copie o desenho dela |
| `boca.py` | Fonemas a partir do texto ou da gravação |
| `render.js` | Fotos de conferência e MP4, em processos paralelos |
| `testar_motor.js` | Testes automáticos sobre uma cena |
| `medir_movimento.py` | Mede câmera, movimento e tempo parado por plano (precisa de OpenCV) |

Uma cena é uma página HTML que define `DURACAO`, `async preparar({altura,fps})` e `desenhar(quadro)`. Exemplo completo no repositório: `videos/teste_motor_v2/`.

## Processo

1. **Modelo único por personagem.** Cores, proporções e formas ficam em um arquivo só, tirado da ficha da 03. Nenhuma cena redesenha o personagem. Renderize a folha de modelo (ângulos, bocas, expressões, mãos) e compare com a ficha antes de animar. Confira direita e esquerda **do personagem**.
2. **Boca primeiro.** `boca.py texto "fala" inicio` ou, com voz gravada, `boca.py audio fala.wav inicio --rhubarb caminho`. A fala define o tempo do plano.
3. **Poses, depois curvas.** Cada canal (`yaw`, `pitch`, `incl`, `mD`, `lid`…) é uma lista `[segundo, valor, ritmo]`. Ordem de uma virada: olhos, 2 a 3 quadros depois a cabeça, depois o tronco. Use `passa` para passar do ponto e assentar, `antecipa` para tomar impulso.
4. **O que é consequência não se anima à mão.** Cabelo, fitas, mangas e cortina reagem por física ao corpo e ao vento. Mexa no vento, não no fio.
5. **Mão com ação.** Escolha poses (`pinca`, `aponta`, `explica`…), mude `rolo` e dê atraso entre os dedos. Objeto largado passa a existir na mesa no mesmo quadro.
6. **Câmera com profundidade.** Desenhe cada camada com sua distância (`plano(camera, distancia, desenho)`): céu 5000, parede 1400, personagem 1000, objeto próximo 560. A câmera serve à história; movimento sem motivo cansa.
7. **Luz.** Uma luz principal, sombra de cel do lado oposto, contorno de luz na borda e desfoque no fundo.
8. **Fotos antes do vídeo.** `render.js cena.html pasta --fotos 1,3.5,7`. Olhe os quadros. Depois renderize e olhe sequências seguidas de viradas e falas.
9. **Teste.** `testar_motor.js cena.html` e `medir_movimento.py`. Mais movimento não é nota melhor: pausa dramática é escolha. Procure tempo parado que ninguém pediu.

## Limites, para dizer ao usuário

- Cada personagem novo exige construir o modelo dele; ângulos muito abertos (perfil total, costas) precisam de desenho próprio e ainda não existem.
- Não há pernas nem ciclo de caminhada ainda.
- A boca por texto acerta os sons, mas o ritmo só é o do ator depois da gravação.
- É 2D de recorte avançado, não quadro a quadro de estúdio.

## Critérios de qualidade

- [ ] Folha de modelo conferida com a ficha da 03
- [ ] Nenhum membro estica; mão encosta onde deveria
- [ ] Olhos chegam antes da cabeça; cabelo e tecido atrasam
- [ ] Boca fecha em P, B e M
- [ ] Fotos e sequências realmente vistas; testes passaram
- [ ] Relatório diz o que não foi verificado (som, por exemplo)
