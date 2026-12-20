"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { asset } from "@/lib/base";
import Reveal from "./Reveal";

const FILMS = [
  { label: "The Showroom", src: "/videos/drape-film.mp4", poster: "/images/showroom.svg" },
  { label: "Festive Light", src: "/videos/hero-loop.mp4", poster: "/images/lookbook.svg" },
  { label: "The Atelier", src: "/videos/drape-film.mp4", poster: "/images/story.svg" },
] as const;

export default function FilmSection() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const select = (i: number) => {
    setCurrent(i);
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const film = FILMS[current];

  return (
    <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-labelledby="film-heading">
      <Reveal className="section-head">
        <div>
          <span className="eyebrow">The muse film</span>
          <h2 id="film-heading">Feel the drape</h2>
          <p>Surat mornings, showroom light, festive evenings — the cotton as it is lived in. Tap a frame to watch its film.</p>
        </div>
        <Link href="/shop/" className="btn btn-primary btn-sm">
          Purchase the collection <ArrowRight size={15} />
        </Link>
      </Reveal>

      <Reveal>
        <div className="film-grid">
          <div className="film-thumbs">
            {FILMS.slice(0, 1).map((f, i) => (
              <button
                key={f.label}
                className={`film-thumb${current === i ? " active" : ""}`}
                onClick={() => select(i)}
                aria-label={`Watch film: ${f.label}`}
                aria-pressed={current === i}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(f.poster)} alt="" loading="lazy" />
              </button>
            ))}
          </div>

          <div className="film-stage">
            <video
              ref={videoRef}
              key={film.src + current}
              src={asset(film.src)}
              poster={asset(film.poster)}
              muted
              loop
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label={`Film: ${film.label}`}
            />
            <button className="film-toggle" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"} style={{ opacity: playing ? 0.25 : 1 }}>
              {playing ? <Pause size={26} /> : <Play size={26} />}
            </button>
          </div>

          <div className="film-thumbs">
            {FILMS.slice(1).map((f, i) => {
              const idx = i + 1;
              return (
                <button
                  key={f.label}
                  className={`film-thumb${current === idx ? " active" : ""}`}
                  onClick={() => select(idx)}
                  aria-label={`Watch film: ${f.label}`}
                  aria-pressed={current === idx}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(f.poster)} alt="" loading="lazy" />
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
