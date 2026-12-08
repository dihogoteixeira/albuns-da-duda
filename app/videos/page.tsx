import type { Metadata } from "next";
import Link from "next/link";
import { videos } from "@/content/videos";
import { asset } from "@/lib/base";
import { Garland } from "@/components/Decor";

export const metadata: Metadata = { title: "Vídeos · Os Álbuns da Duda" };

export default function VideosPage() {
  return (
    <main className="cinema">
      <Garland letters="" />
      <header className="cinema__header">
        <Link href="/" className="album-top__back">
          <span aria-hidden="true">←</span> Voltar à estante
        </Link>
        <h1 className="cinema__title">Sessão de Cinema da Duda</h1>
        <p className="cinema__hint">pipoca pronta? é só apertar o play</p>
      </header>
      <ul className="cinema__grid">
        {videos.map((v, i) => (
          <li key={v.file} className={`reel ${v.vertical ? "reel--vertical" : ""}`}>
            <div className="reel__tv">
              <video
                controls
                preload="none"
                playsInline
                poster={asset(`/videos/${v.file}.jpg`)}
                src={asset(`/videos/${v.file}.mp4`)}
              />
            </div>
            <p className="reel__title">
              <span className="reel__num">{String(i + 1).padStart(2, "0")}</span>
              {v.title}
              <span className="reel__dur">{v.duration}</span>
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
