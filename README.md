# Os Álbuns da Duda ♡

Site com a estante de álbuns da Duda: abertura em vídeo, quarto com estante,
álbuns que se folheiam como um livro de verdade e uma sessão de vídeos.

Feito com Next.js (exportação estática) e publicado no GitHub Pages.

## Adicionar um álbum novo

1. Coloque o livro na estante em `content/shelf.ts` (título, subtítulo, cor da capa).
2. Importe as fotos. A revelação profissional é automática (`scripts/grade.mjs`):
   balanço de branco, exposição, sombras/realces, vibração, curva S, vinheta sutil e nitidez.

   ```bash
   npm run album -- --src "/Volumes/SD/DCIM/100MSDCF" --slug nome-do-livro
   ```

   Para importar sem tratamento: acrescente `--enhance off`.
3. Escolha a foto da capa em `coverPhoto` (ex.: `"014"`) e, se quiser,
   esconda fotos com `hide: ["001", "002"]`.
4. Faça commit e push na branch `main`: o GitHub publica sozinho.

Livros sem fotos aparecem na estante como "em breve" e não abrem.

## Vídeos

Os vídeos ficam em `public/videos/` e a lista em `content/videos.ts`.
Para converter um vídeo da câmera para a web:

```bash
ffmpeg -i ENTRADA.MP4 -vf "scale=-2:720" -c:v libx264 -crf 27 -preset slow \
  -c:a aac -b:a 128k -movflags +faststart public/videos/video-4.mp4
ffmpeg -ss 5 -i public/videos/video-4.mp4 -frames:v 1 public/videos/video-4.jpg
```

## Rodar no computador

```bash
npm install
npm run dev
```
