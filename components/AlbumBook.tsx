"use client";

import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import type { AlbumPage } from "@/lib/albums";
import { asset } from "@/lib/base";
import MagicDust from "./MagicDust";
import { Crown, Divider, Filigree, GoldDefs, Heart } from "./Royal";

type Props = {
  slug: string;
  title: string;
  subtitle?: string;
  color: string;
  coverPhoto?: string;
  count: number;
  pages: AlbumPage[];
};

type Flip = import("page-flip").PageFlip;

export default function AlbumBook(props: Props) {
  const { slug, title, subtitle, pages } = props;
  const bookRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<Flip | null>(null);
  const [page, setPage] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(true);
  soundRef.current = sound;

  const total = pages.length + 2; // + capa e contracapa

  useEffect(() => {
    let destroyed = false;
    let pf: Flip | null = null;
    import("page-flip").then(({ PageFlip }) => {
      if (destroyed || !bookRef.current) return;
      pf = new PageFlip(bookRef.current, {
        width: 500,
        height: 625,
        size: "stretch",
        minWidth: 240,
        maxWidth: 720,
        minHeight: 300,
        maxHeight: 900,
        showCover: true,
        usePortrait: true,
        maxShadowOpacity: 0.45,
        flippingTime: 900,
        mobileScrollSupport: false,
        showPageCorners: true,
        autoSize: true,
      });
      pf.loadFromHTML(bookRef.current.querySelectorAll<HTMLElement>(".pg"));
      pf.on("flip", (e) => {
        const i = Number(e.data);
        setPage(i);
        preload(bookRef.current, i);
      });
      pf.on("changeState", (e) => {
        if (e.data === "flipping" && soundRef.current) playPageSound();
      });
      pf.on("changeOrientation", (e) => setPortrait(e.data === "portrait"));
      setPortrait(pf.getOrientation() === "portrait");
      flipRef.current = pf;
      preload(bookRef.current, 0);
      setReady(true);
    });
    return () => {
      destroyed = true;
      pf?.destroy();
      flipRef.current = null;
    };
  }, []);

  const next = useCallback(() => flipRef.current?.flipNext("bottom"), []);
  const prev = useCallback(() => flipRef.current?.flipPrev("bottom"), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const atStart = page === 0;
  const atEnd = page >= total - (portrait ? 1 : 2) && page !== 0;

  let label: string;
  if (page === 0) label = "Capa";
  else if (page >= total - 1) label = "Contracapa";
  else if (portrait) label = `Página ${page} de ${total - 2}`;
  else label = `Páginas ${page}–${Math.min(page + 1, total - 2)} de ${total - 2}`;

  return (
    <div
      className={`album-stage ${ready ? "is-ready" : ""} ${
        !portrait && page === 0 ? "is-closed-front" : ""
      } ${!portrait && page >= total - 1 ? "is-closed-back" : ""}`}
    >
      <GoldDefs />
      <MagicDust ambient={28} />
      <header className="album-top">
        <Link href="/" className="ghost-btn">
          <span aria-hidden="true">←</span> <span className="ghost-btn__text">Voltar à estante</span>
        </Link>
        <div className="album-top__title">
          <strong>{title}</strong>
          {subtitle && <span>{subtitle}</span>}
        </div>
        <button
          className="ghost-btn album-top__sound"
          onClick={() => setSound((s) => !s)}
          aria-pressed={sound}
          title={sound ? "Desligar som das páginas" : "Ligar som das páginas"}
        >
          {sound ? "Som ♪" : "Sem som"}
        </button>
      </header>

      <div className="album-desk">
        <div className="album-book-wrap">
          <div ref={bookRef} className="album-book">
            <BookPages {...props} />
          </div>
        </div>
      </div>

      <footer className="album-controls">
        <button className="royal-btn page-btn page-btn--prev" onClick={prev} disabled={atStart} aria-label="Voltar página">
          <span className="page-btn__arrow" aria-hidden="true">‹</span>
          <span className="page-btn__text">Voltar</span>
        </button>
        <span className="album-controls__count" aria-live="polite">
          {label}
        </span>
        <button className="royal-btn page-btn page-btn--next" onClick={next} disabled={atEnd} aria-label="Próxima página">
          <span className="page-btn__text">{page === 0 ? "Abrir" : "Próxima"}</span>
          <span className="page-btn__arrow" aria-hidden="true">›</span>
        </button>
      </footer>
      <span className="sr-only">Use as setas do teclado ou arraste a ponta da página para folhear o álbum {slug}.</span>
    </div>
  );
}

/** Conteúdo das páginas. Memoizado: o page-flip move esses nós no DOM. */
const BookPages = memo(function BookPages({ slug, title, subtitle, color, coverPhoto, count, pages }: Props) {
  const src = (id: string) => asset(`/albums/${slug}/full/${id}.webp`);
  return (
    <>
      <div className={`pg pg--cover leather--${color}`} data-density="hard">
        <div className="cover">
          <CoverFrame />
          <Crown className="cover__crown" />
          <div className="cover__oval">{coverPhoto && <img src={src(coverPhoto)} alt="" />}</div>
          <h1 className="cover__title">{title}</h1>
          {subtitle && <p className="cover__sub">{subtitle}</p>}
        </div>
      </div>

      {pages.map((p, i) => {
        const side = i % 2 === 0 ? "pg--left" : "pg--right";
        return (
          <div key={i} className={`pg pg--paper ${side}`}>
            <div className="paper">
              {p.kind === "title" && (
                <div className="title-page">
                  <Crown className="title-page__crown" />
                  <p className="title-page__kicker">álbum de memórias</p>
                  <h2 className="title-page__title">{title}</h2>
                  {subtitle && <p className="title-page__sub">{subtitle}</p>}
                  <Divider className="title-page__orn" />
                  <p className="title-page__count">
                    {count} fotos · com amor <Heart className="inline-heart" />
                  </p>
                </div>
              )}
              {p.kind === "end" && (
                <div className="end-page">
                  <p className="end-page__script">fim</p>
                  <Divider className="title-page__orn" />
                  <p className="end-page__text">
                    Que venham muitos outros capítulos,
                    <br />
                    Duda <Heart className="inline-heart" />
                  </p>
                </div>
              )}
              {p.kind === "blank" && (
                <div className="end-page">
                  <Heart className="blank-heart" />
                </div>
              )}
              {p.kind === "photos" && (
                <div className={`photos photos--${p.layout}`}>
                  {p.photos.map((ph) => (
                    <figure
                      key={ph.id}
                      className="mount"
                      style={{ "--ar": `${ph.w / ph.h}` } as React.CSSProperties}
                    >
                      <img data-src={src(ph.id)} alt={`Foto ${Number(ph.id)}`} width={ph.w} height={ph.h} />
                      <span className="corner corner--tl" />
                      <span className="corner corner--tr" />
                      <span className="corner corner--bl" />
                      <span className="corner corner--br" />
                    </figure>
                  ))}
                </div>
              )}
              <span className="paper__num">{i + 1}</span>
            </div>
          </div>
        );
      })}

      <div className={`pg pg--cover pg--back leather--${color}`} data-density="hard">
        <div className="cover cover--back">
          <CoverFrame />
          <Crown className="cover__crown" />
          <p className="cover__mono">D</p>
          <p className="cover__back-text">feito com amor</p>
        </div>
      </div>
    </>
  );
});

function CoverFrame() {
  return (
    <>
      <span className="cover__corner cover__corner--tl" />
      <span className="cover__corner cover__corner--tr" />
      <span className="cover__corner cover__corner--bl" />
      <span className="cover__corner cover__corner--br" />
      <span className="cover__frame">
        <Filigree className="fil fil--tl" />
        <Filigree className="fil fil--tr" />
        <Filigree className="fil fil--bl" />
        <Filigree className="fil fil--br" />
      </span>
    </>
  );
}

/** Carrega as fotos das páginas próximas (antes e depois da atual). */
function preload(root: HTMLElement | null, current: number) {
  if (!root) return;
  const all = root.querySelectorAll<HTMLElement>(".pg");
  for (let i = Math.max(0, current - 2); i <= Math.min(all.length - 1, current + 5); i++) {
    all[i].querySelectorAll<HTMLImageElement>("img[data-src]").forEach((img) => {
      img.src = img.dataset.src!;
      img.removeAttribute("data-src");
    });
  }
}

let audioCtx: AudioContext | null = null;
/** Som sintetizado de papel virando (sem arquivo de áudio). */
function playPageSound() {
  try {
    audioCtx ??= new AudioContext();
    const ctx = audioCtx;
    const dur = 0.45;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const env = Math.sin(Math.PI * Math.min(1, t * 1.6)) ** 2 * (1 - t);
      data[i] = (Math.random() * 2 - 1) * env * (0.6 + 0.4 * Math.sin(t * 60));
    }
    const srcNode = ctx.createBufferSource();
    srcNode.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1800, ctx.currentTime);
    bp.frequency.linearRampToValueAtTime(3800, ctx.currentTime + dur);
    bp.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0.18;
    srcNode.connect(bp).connect(gain).connect(ctx.destination);
    srcNode.start();
  } catch {
    /* sem áudio */
  }
}
