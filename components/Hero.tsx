"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { asset } from "@/lib/base";

const SilkDrape = dynamic(() => import("@/three/SilkDrape"), { ssr: false });

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-line-inner",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.05, stagger: 0.12, delay: 0.15 }
      )
        .fromTo(
          ".hero-fade",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 },
          "-=0.55"
        );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={rootRef} aria-label="Lakshmi Kurti Collection — new season">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-fallback" src={asset("/images/hero-fallback.svg")} alt="" aria-hidden="true" />
      <SilkDrape />
      <div className="hero-veil" aria-hidden="true" />

      <div className="container hero-content">
        <span className="eyebrow hero-fade">New Season · Pure Cotton</span>
        <h1>
          <span className="mask-line">
            <span className="hero-line-inner">Elegance in</span>
          </span>
          <span className="mask-line">
            <span className="hero-line-inner">
              every <em>thread</em>
            </span>
          </span>
        </h1>
        <p className="hero-sub hero-fade">
          Timeless kurtis from our Surat atelier — breathable pure cotton, hand-finished
          details and silhouettes made to move with you, season after season.
        </p>
        <div className="hero-ctas hero-fade">
          <Link href="/shop/" className="btn btn-primary">
            Shop the collection <ArrowRight size={16} />
          </Link>
          <Link href="/our-story/" className="btn btn-outline">
            Our story
          </Link>
        </div>
        <div className="hero-stats hero-fade">
          <div>
            <strong>100%</strong>
            <span>Pure cotton</span>
          </div>
          <div>
            <strong>7 days</strong>
            <span>Return & exchange</span>
          </div>
          <div>
            <strong>Surat</strong>
            <span>Atelier & showroom</span>
          </div>
        </div>
      </div>

      <span className="scroll-cue" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
