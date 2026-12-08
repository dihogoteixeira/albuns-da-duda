import type { Metadata } from "next";
import Link from "next/link";
import { videos } from "@/content/videos";
import { asset } from "@/lib/base";
import MagicDust from "@/components/MagicDust";
import { Crown, Filigree, GoldDefs } from "@/components/Royal";

export const metadata: Metadata = { title: "Vídeos · Os Álbuns da Duda" };

export default function VideosPage() {
  return (
    <main className="cinema">
      <GoldDefs />
      <MagicDust ambient={30} />
      <div className="swag" aria-hidden="true" />
      <span className="cinema__curtain cinema__curtain--l" aria-hidden="true" />
      <span className="cinema__curtain cinema__curtain--r" aria-hidden="true" />
      <header className="cinema__header">
        <Link href="/" className="ghost-btn">
          <span aria-hidden="true">←</span> <span className="ghost-btn__text">Voltar à biblioteca</span>
        </Link>
        <Crown className="cinema__crown" />
        <h1 className="cinema__title">O Cinema do Castelo</h1>
        <p className="cinema__hint">sente-se no trono e aperte o play</p>
      </header>
      <ul className="cinema__grid">
        {videos.map((v, i) => (
          <li key={v.file} className={`reel ${v.vertical ? "reel--vertical" : ""}`}>
            <div className="reel__frame">
              <Filigree className="fil fil--tl" />
              <Filigree className="fil fil--tr" />
              <Filigree className="fil fil--bl" />
              <Filigree className="fil fil--br" />
              <video
                controls
                preload="none"
                playsInline
                poster={asset(`/videos/${v.file}.jpg`)}
                src={asset(`/videos/${v.file}.mp4`)}
              />
            </div>
            <p className="reel__title">
              <span className="reel__num">{["I", "II", "III", "IV", "V", "VI"][i] ?? i + 1}</span>
              {v.title}
              <span className="reel__dur">{v.duration}</span>
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
