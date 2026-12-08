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
import { proGrade } from "./grade.mjs";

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

// Revelação profissional automática (scripts/grade.mjs): balanço de branco, exposição,
// sombras/realces, vibração, curva S, vinheta sutil e nitidez. --enhance off desliga.
const enhance = args.enhance !== "off";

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
    const resized = sharp(path.join(src, f), { failOn: "none" })
      .rotate()
      .resize({ width: 2200, height: 2200, fit: "inside", withoutEnlargement: true });
    const graded = enhance ? await proGrade(resized) : resized;
    const buf = await graded.png({ compressionLevel: 0 }).toBuffer();
    const full = await sharp(buf).webp({ quality: 84, smartSubsample: true }).toFile(path.join(outDir, "full", `${name}.webp`));
    await sharp(buf)
      .resize({ width: 520, height: 520, fit: "inside" })
      .webp({ quality: 74 })
      .toFile(path.join(outDir, "thumb", `${name}.webp`));
    photos[i] = { id: name, w: full.width, h: full.height, original: f };
    done++;
    if (done % 20 === 0 || done === files.length) console.log(`  ${done}/${files.length}`);
  }
});
await Promise.all(workers);

await fs.writeFile(manifestPath, JSON.stringify({ slug, photos }, null, 2) + "\n");
console.log(`Pronto! Manifesto em content/albums/${slug}.json`);
