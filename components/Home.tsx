"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { asset } from "@/lib/base";
import MagicDust from "./MagicDust";
import { Castle, Crown, Divider, Filigree, GoldDefs, Heart, Lock, Moon } from "./Royal";

export type HomeBook = {
  slug: string;
  title: string;
  subtitle?: string;
  color: string;
  count: number;
  coverPhoto?: string;
};

const INTRO_KEY = "duda-intro-vista";
type Phase = "idle" | "closing" | "opening" | "done";

export default function Home({ shelves }: { shelves: HomeBook[][] }) {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_KEY)) setPhase("done");
  }, []);

  const open = () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    setPhase("closing");
    setTimeout(() => setPhase("opening"), 750);
    setTimeout(() => setPhase("done"), 2500);
  };

  return (
    <>
      <GoldDefs />
      <Room shelves={shelves} />
      {phase !== "done" && <Stage phase={phase} onOpen={open} />}
    </>
  );
}

/* ---------- Abertura: palco com cortinas ---------- */
function Stage({ phase, onOpen }: { phase: Phase; onOpen: () => void }) {
  return (
    <section className={`stage stage--${phase}`} aria-label="Abertura">
      <div className="stage__screen">
        <video
          className="stage__video"
          src={asset("/videos/teaser.mp4")}
          poster={asset("/videos/teaser.jpg")}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="stage__veil" />
      </div>
      <MagicDust ambient={60} />

      <div className="curtain curtain--left">
        <span className="curtain__tie" />
      </div>
      <div className="curtain curtain--right">
        <span className="curtain__tie" />
      </div>
      <div className="valance" />

      <div className="plaque">
        <Crown className="plaque__crown" />
        <p className="plaque__kicker">Era uma vez…</p>
        <h1 className="plaque__name">Duda</h1>
        <Divider className="plaque__divider" />
        <p className="plaque__sub">a biblioteca encantada das suas memórias</p>
        <button className="royal-btn" onClick={onOpen} autoFocus>
          <span>Abrir as cortinas</span>
        </button>
        <Link className="plaque__link" href="/videos" onClick={() => sessionStorage.setItem(INTRO_KEY, "1")}>
          ou assistir aos vídeos
        </Link>
      </div>
    </section>
  );
}

/* ---------- Biblioteca do castelo ---------- */
function Room({ shelves }: { shelves: HomeBook[][] }) {
  const router = useRouter();
  const [opening, setOpening] = useState<string | null>(null);

  const open = (b: HomeBook) => {
    if (!b.count || opening) return;
    setOpening(b.slug);
    setTimeout(() => router.push(`/album/${b.slug}`), 700);
  };

  return (
    <main className={`castle ${opening ? "is-leaving" : ""}`}>
      <MagicDust />
      <div className="castle__wall">
        <div className="swag" aria-hidden="true" />
        <div className="lights" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>

        <div className="arch-window" aria-hidden="true">
          <div className="arch-window__sky">
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className="twinkle" style={{ "--i": i } as React.CSSProperties} />
            ))}
            <Moon className="arch-window__moon" />
            <Castle className="arch-window__castle" />
          </div>
          <span className="arch-window__mullion" />
          <span className="arch-window__drape arch-window__drape--l" />
          <span className="arch-window__drape arch-window__drape--r" />
        </div>

        <header className="castle__header">
          <p className="castle__kicker">A biblioteca encantada da</p>
          <h1 className="castle__title">Duda</h1>
          <Divider className="castle__divider" />
          <p className="castle__hint">escolha um livro para abrir</p>
        </header>

        <div className="castle__scene">
          <div className="bookcase">
            <Crown className="bookcase__crown" />
            <div className="bookcase__arch">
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
                  </div>
                  <div className="bookcase__plank" />
                </div>
              ))}
            </div>
            <div className="bookcase__base" />
          </div>

          <Link href="/videos" className="mirror" aria-label="Espelho mágico: assistir aos vídeos">
            <span className="mirror__frame">
              <span className="mirror__glass">
                <video
                  src={asset("/videos/teaser.mp4")}
                  poster={asset("/videos/teaser.jpg")}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                />
              </span>
              <Crown className="mirror__crown" />
            </span>
            <span className="mirror__label">Espelho mágico · vídeos</span>
          </Link>
        </div>
      </div>
      <div className="castle__floor" aria-hidden="true">
        <div className="carpet" />
      </div>
    </main>
  );
}

const spineSizes = [
  { h: 84, w: 42 },
  { h: 92, w: 48 },
  { h: 78, w: 38 },
  { h: 88, w: 52 },
  { h: 82, w: 44 },
  { h: 94, w: 40 },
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
  if (book.count > 0) {
    return (
      <button
        className={`tome leather--${book.color} ${opening ? "is-opening" : ""}`}
        onClick={onOpen}
        aria-label={`Abrir o álbum ${book.title}${book.subtitle ? `, ${book.subtitle}` : ""}`}
      >
        <span className="tome__frame">
          <Filigree className="fil fil--tl" />
          <Filigree className="fil fil--tr" />
          <Filigree className="fil fil--bl" />
          <Filigree className="fil fil--br" />
        </span>
        <Crown className="tome__crown" />
        <span className="tome__oval">
          {book.coverPhoto && <img src={asset(`/albums/${book.slug}/thumb/${book.coverPhoto}.webp`)} alt="" />}
        </span>
        <span className="tome__title">{book.title}</span>
        {book.subtitle && <span className="tome__sub">{book.subtitle}</span>}
        <span className="tome__clasp" aria-hidden="true" />
        <span className="tome__tag">
          abrir <Heart className="tome__heart" />
        </span>
      </button>
    );
  }

  const s = spineSizes[index % spineSizes.length];
  return (
    <span
      className={`spine leather--${book.color}`}
      style={{ "--h": `${s.h}%`, "--w": `${s.w}px` } as React.CSSProperties}
      title={`${book.title} · em breve`}
      aria-label={`${book.title}, em breve`}
      role="img"
    >
      <span className="spine__band" />
      <span className="spine__title">{book.title}</span>
      <span className="spine__band" />
      <Lock className="spine__lock" />
      <span className="spine__soon">em breve</span>
    </span>
  );
}
