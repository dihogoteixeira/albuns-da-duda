/**
 * Livros da estante.
 * Para um livro ficar disponível, importe as fotos com o mesmo slug:
 *   npm run album -- --src "<pasta das fotos>" --slug <slug>
 * Livros sem fotos aparecem na estante, mas ficam "em breve" (não abrem).
 */
export type ShelfBook = {
  slug: string;
  title: string;
  subtitle?: string;
  date?: string;
  /** cor do tecido da capa */
  color: "blush" | "rose" | "lilac" | "peach" | "cream" | "berry";
  /** número da foto usada na janelinha da capa (ex.: "001") */
  coverPhoto?: string;
  /** fotos que não devem aparecer no álbum (ex.: testes da câmera) */
  hide?: string[];
};

export const shelves: ShelfBook[][] = [
  [
    {
      slug: "formatura-abc-pre2",
      title: "Formatura do ABC da Duda",
      subtitle: "Pré 2 · Turma A",
      color: "blush",
      coverPhoto: "012",
      hide: ["001", "002"], // folha e árvore (testes da câmera)
    },
    { slug: "aniversarios", title: "Aniversários", color: "lilac" },
    { slug: "ferias-em-familia", title: "Férias em Família", color: "peach" },
    { slug: "natal", title: "Natal", color: "berry" },
  ],
  [
    { slug: "primeiro-ano", title: "1º Ano", color: "rose" },
    { slug: "momentos", title: "Momentos", color: "cream" },
    { slug: "viagens", title: "Viagens", color: "blush" },
  ],
];
