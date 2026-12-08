#!/usr/bin/env node
/**
 * Importa uma pasta de fotos para um álbum do site.
 *
 * Uso:
 *   npm run album -- --src "/Volumes/SD/DCIM/100MSDCF" --slug formatura-abc-pre2
 *
 * - Gera fotos otimizadas (WebP) em public/albums/<slug>/
 * - Gera o manifesto content/albums/<slug>.json com a lista de fotos
 * - O livro na estante (content/shelf.ts) com o mesmo slug passa a ficar disponível.
 */
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(" ")
    .split("--")
    .filter(Boolean)
    .map((p) => {
      const [k, ...v] = p.trim().split(" ");
      return [k, v.join(" ").replace(/^"|"$/g, "")];
    })
);

const src = args.src;
const slug = args.slug;
if (!src || !slug) {
  console.error('Uso: npm run album -- --src "<pasta das fotos>" --slug <id-do-livro>');
  process.exit(1);
}

// Tratamento automático: tira o aspecto "lavado", realça detalhes em luz baixa,
// dá um pouco mais de vida às cores e nitidez. Use --enhance off para desligar.
const enhance = args.enhance !== "off";
const enhancePhoto = (img) =>
  img
    .normalise({ lower: 0.4, upper: 99.6 })
    .clahe({ width: 260, height: 260, maxSlope: 2 })
    .modulate({ saturation: 1.07, brightness: 1.02 })
    .sharpen({ sigma: 0.6, m1: 0.4, m2: 1.2 });

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "albums", slug);
const manifestPath = path.join(root, "content", "albums", `${slug}.json`);
await fs.mkdir(path.join(outDir, "full"), { recursive: true });
await fs.mkdir(path.join(outDir, "thumb"), { recursive: true });
await fs.mkdir(path.dirname(manifestPath), { recursive: true });

const files = (await fs.readdir(src))
  .filter((f) => /\.(jpe?g|png|heic|webp)$/i.test(f) && !f.startsWith("."))
  .sort();

console.log(`Importando ${files.length} fotos de ${src} → ${slug}`);

const photos = new Array(files.length);
let done = 0;
const queue = files.map((f, i) => ({ f, i }));
const workers = Array.from({ length: Math.max(2, os.cpus().length - 2) }, async () => {
  while (queue.length) {
    const { f, i } = queue.shift();
    const name = String(i + 1).padStart(3, "0");
    const input = sharp(path.join(src, f), { failOn: "none" }).rotate();
    let pipeline = input
      .clone()
      .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true });
    if (enhance) pipeline = enhancePhoto(pipeline);
    const full = await pipeline
      .webp({ quality: 80 })
      .toFile(path.join(outDir, "full", `${name}.webp`));
    let thumb = input.clone().resize({ width: 520, height: 520, fit: "inside" });
    if (enhance) thumb = enhancePhoto(thumb);
    await thumb
      .webp({ quality: 70 })
      .toFile(path.join(outDir, "thumb", `${name}.webp`));
    photos[i] = { id: name, w: full.width, h: full.height, original: f };
    done++;
    if (done % 20 === 0 || done === files.length) console.log(`  ${done}/${files.length}`);
  }
});
await Promise.all(workers);

await fs.writeFile(manifestPath, JSON.stringify({ slug, photos }, null, 2) + "\n");
console.log(`Pronto! Manifesto em content/albums/${slug}.json`);
