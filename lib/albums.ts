import fs from "node:fs";
import path from "node:path";
import { shelves, type ShelfBook } from "@/content/shelf";

export type Photo = { id: string; w: number; h: number };
export type AlbumPage =
  | { kind: "photos"; layout: "single" | "stack" | "pair"; photos: Photo[] }
  | { kind: "title" }
  | { kind: "end" }
  | { kind: "blank" };

const dir = path.join(process.cwd(), "content", "albums");

export function getPhotos(slug: string): Photo[] {
  const file = path.join(dir, `${slug}.json`);
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as { photos: Photo[] };
  const hidden = new Set(shelves.flat().find((b) => b.slug === slug)?.hide ?? []);
  return data.photos.filter((p) => !hidden.has(p.id)).map(({ id, w, h }) => ({ id, w, h }));
}

export function allBooks(): (ShelfBook & { count: number })[] {
  return shelves.flat().map((b) => ({ ...b, count: getPhotos(b.slug).length }));
}

export function getBook(slug: string) {
  return allBooks().find((b) => b.slug === slug);
}

/** Monta as páginas: no máximo 2 fotos por página. */
export function buildPages(photos: Photo[]): AlbumPage[] {
  const pages: AlbumPage[] = [{ kind: "title" }];
  const land = (p: Photo) => p.w >= p.h;
  for (let i = 0; i < photos.length; ) {
    const a = photos[i];
    const b = photos[i + 1];
    if (b && land(a) && land(b)) {
      pages.push({ kind: "photos", layout: "stack", photos: [a, b] });
      i += 2;
    } else {
      pages.push({ kind: "photos", layout: "single", photos: [a] });
      i += 1;
    }
  }
  pages.push({ kind: "end" });
  // capa + miolo + contracapa: o miolo precisa ter número par de páginas
  if (pages.length % 2 === 1) pages.splice(pages.length - 1, 0, { kind: "blank" });
  return pages;
}
