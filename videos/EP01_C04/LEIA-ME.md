# A Sexta Pessoa, EP01 cena 4: animatic em código

Desenho, movimento e som feitos só por código (canvas + FFmpeg). Sem voz e sem música; as falas estão em legenda.

- `cena.js`: os 13 planos e o título. `cena.html`: página que os desenha.
- `som.py`: som da cena.
- `node render.js video mudo.mp4 [semlegenda]` gera a imagem (cerca de 7 min).
- `python3 som.py som.wav` gera o som.
- `ffmpeg -i mudo.mp4 -i som.wav -c:v copy -c:a aac -shortest final.mp4` junta os dois.
