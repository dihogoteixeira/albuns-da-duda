import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlbumBook from "@/components/AlbumBook";
import { allBooks, buildPages, getBook, getPhotos } from "@/lib/albums";

export const dynamicParams = false;

export function generateStaticParams() {
  return allBooks()
    .filter((b) => b.count > 0)
    .map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/album/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  return { title: book ? `${book.title} · Os Álbuns da Duda` : "Álbum" };
}

export default async function AlbumPage({ params }: PageProps<"/album/[slug]">) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book || !book.count) notFound();
  const photos = getPhotos(slug);
  return (
    <AlbumBook
      slug={slug}
      title={book.title}
      subtitle={book.subtitle}
      color={book.color}
      coverPhoto={book.coverPhoto ?? photos[0]?.id}
      count={photos.length}
      pages={buildPages(photos)}
    />
  );
}
