"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import { Bow, Garland, Heart, RoseVase } from "./Decor";

export type HomeBook = {
  slug: string;
  title: string;
  subtitle?: string;
  color: string;
  count: number;
  coverPhoto?: string;
};

const INTRO_KEY = "duda-intro-vista";

export default function Home({ shelves }: { shelves: HomeBook[][] }) {
  const [introOpen, setIntroOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_KEY)) setIntroOpen(false);
  }, []);

  const enter = () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    setLeaving(true);
    setTimeout(() => setIntroOpen(false), 900);
  };

  return (
    <>
      <Room shelves={shelves} />
      {introOpen && <Intro leaving={leaving} onEnter={enter} />}
    </>
  );
}

function Intro({ leaving, onEnter }: { leaving: boolean; onEnter: () => void }) {
  return (
    <section className={`intro ${leaving ? "intro--leaving" : ""}`} aria-label="Abertura">
      <video
        className="intro__video"
        src={asset("/videos/teaser.mp4")}
        poster={asset("/videos/teaser.jpg")}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="intro__veil" />
      <div className="intro__petals" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>
            <Heart />
          </span>
        ))}
      </div>
      <div className="intro__card">
        <Bow className="intro__bow" />
        <p className="intro__kicker">bem-vindos ao cantinho da</p>
        <h1 className="intro__name">Duda</h1>
        <p className="intro__sub">álbuns de fotos · vídeos · memórias</p>
        <button className="btn btn--primary" onClick={onEnter} autoFocus>
          Entrar no quarto <Heart className="btn__heart" />
        </button>
        <Link className="intro__link" href="/videos" onClick={() => sessionStorage.setItem(INTRO_KEY, "1")}>
          ou assistir aos vídeos
        </Link>
      </div>
    </section>
  );
}

function Room({ shelves }: { shelves: HomeBook[][] }) {
  const router = useRouter();
  const [opening, setOpening] = useState<string | null>(null);
  const featured = shelves.flat().find((b) => b.count > 0);

  const open = (b: HomeBook) => {
    if (!b.count || opening) return;
    setOpening(b.slug);
    setTimeout(() => router.push(`/album/${b.slug}`), 650);
  };

  return (
    <main className="room">
      <div className="room__wall">
        <Garland />
        <header className="room__header">
          <h1 className="room__title">Os Álbuns da Duda</h1>
          <p className="room__hint">escolha um livro na estante</p>
        </header>

        <div className="room__scene">
          <div className="wall-frame" aria-hidden="true">
            <span className="wall-frame__nail" />
            {featured?.coverPhoto && (
              <img src={asset(`/albums/${featured.slug}/thumb/${featured.coverPhoto}.webp`)} alt="" />
            )}
          </div>

          <div className="bookcase">
            <div className="bookcase__crown" />
            <RoseVase className="bookcase__vase" />
            <Bow className="bookcase__bow" />
            {shelves.map((row, r) => (
              <div className="bookcase__row" key={r}>
                <div className="bookcase__books">
                  {row.map((b, i) => (
                    <BookOnShelf
                      key={b.slug}
                      book={b}
                      index={i + r * 3}
                      opening={opening === b.slug}
                      onOpen={() => open(b)}
                    />
                  ))}
                  {r === shelves.length - 1 && <ShelfBunny />}
                </div>
                <div className="bookcase__plank" />
              </div>
            ))}
            <div className="bookcase__base" />
          </div>

          <Link href="/videos" className="tv" aria-label="Sessão de vídeos">
            <span className="tv__antenna" />
            <span className="tv__body">
              <span className="tv__screen">
                <TvScreen />
              </span>
              <span className="tv__panel">
                <span className="tv__knob" />
                <span className="tv__knob" />
                <span className="tv__grill" />
              </span>
            </span>
            <span className="tv__label">Vídeos ▸</span>
            <span className="tv__stand" />
          </Link>
        </div>
      </div>
      <div className="room__floor">
        <div className="rug" />
      </div>
    </main>
  );
}

function TvScreen() {
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <video
      ref={ref}
      src={asset("/videos/teaser.mp4")}
      poster={asset("/videos/teaser.jpg")}
      muted
      loop
      autoPlay
      playsInline
      preload="metadata"
    />
  );
}

const spineSizes = [
  { h: 86, w: 40 },
  { h: 94, w: 46 },
  { h: 80, w: 36 },
  { h: 90, w: 50 },
  { h: 84, w: 42 },
  { h: 96, w: 38 },
];

function BookOnShelf({
  book,
  index,
  opening,
  onOpen,
}: {
  book: HomeBook;
  index: number;
  opening: boolean;
  onOpen: () => void;
}) {
  const available = book.count > 0;

  if (available) {
    return (
      <button
        className={`shelf-cover cloth--${book.color} ${opening ? "is-opening" : ""}`}
        onClick={onOpen}
        aria-label={`Abrir o álbum ${book.title}${book.subtitle ? `, ${book.subtitle}` : ""}`}
      >
        <span className="shelf-cover__frame">
          {book.coverPhoto && (
            <img src={asset(`/albums/${book.slug}/thumb/${book.coverPhoto}.webp`)} alt="" />
          )}
        </span>
        <span className="shelf-cover__title">{book.title}</span>
        {book.subtitle && <span className="shelf-cover__sub">{book.subtitle}</span>}
        <span className="shelf-cover__ribbon" aria-hidden="true" />
        <span className="shelf-cover__tag">abrir ♡</span>
      </button>
    );
  }

  const s = spineSizes[index % spineSizes.length];
  return (
    <span
      className={`spine cloth--${book.color}`}
      style={{ "--h": `${s.h}%`, "--w": `${s.w}px` } as React.CSSProperties}
      title={`${book.title} · em breve`}
      aria-label={`${book.title}, em breve`}
      role="img"
    >
      <span className="spine__band" />
      <span className="spine__title">{book.title}</span>
      <span className="spine__band spine__band--bottom" />
      <span className="spine__soon">em breve</span>
    </span>
  );
}

function ShelfBunny() {
  return (
    <svg className="shelf-bunny" viewBox="0 0 80 100" aria-hidden="true">
      <ellipse cx="28" cy="22" rx="8" ry="22" fill="#fff" stroke="#f0c4d2" strokeWidth="2" />
      <ellipse cx="52" cy="22" rx="8" ry="22" fill="#fff" stroke="#f0c4d2" strokeWidth="2" />
      <ellipse cx="28" cy="24" rx="4" ry="15" fill="#f7c6d4" />
      <ellipse cx="52" cy="24" rx="4" ry="15" fill="#f7c6d4" />
      <ellipse cx="40" cy="78" rx="27" ry="22" fill="#fff" stroke="#f0c4d2" strokeWidth="2" />
      <circle cx="40" cy="50" r="20" fill="#fff" stroke="#f0c4d2" strokeWidth="2" />
      <circle cx="33" cy="48" r="2.4" fill="#5b3442" />
      <circle cx="47" cy="48" r="2.4" fill="#5b3442" />
      <ellipse cx="40" cy="55" rx="3" ry="2" fill="#f29bb5" />
      <circle cx="28" cy="56" r="4" fill="#f7c6d4" opacity=".7" />
      <circle cx="52" cy="56" r="4" fill="#f7c6d4" opacity=".7" />
      <path d="M30 68 q10 6 20 0 l-4 6 h-12z" fill="#f29bb5" />
    </svg>
  );
}
