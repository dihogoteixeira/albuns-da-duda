import Home from "@/components/Home";
import { getPhotos } from "@/lib/albums";
import { shelves } from "@/content/shelf";

export default function Page() {
  const data = shelves.map((row) =>
    row.map((b) => ({
      slug: b.slug,
      title: b.title,
      subtitle: b.subtitle,
      color: b.color,
      coverPhoto: b.coverPhoto,
      count: getPhotos(b.slug).length,
    }))
  );
  return <Home shelves={data} />;
}
