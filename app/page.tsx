import Link from "next/link";
import { ArrowRight, Clock, Leaf, MapPin, RotateCcw, Scissors, ShoppingBag, Star, Truck } from "lucide-react";
import { products, categories, type Category } from "@/data/products";
import { testimonials } from "@/data/testimonials";
import { showroomMapUrl, site } from "@/data/site";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { asset } from "@/lib/base";

const categoryImages: Record<Category, string> = {
  "Daily Wear": asset("/images/products/ira-mul-cotton-kurti.svg"),
  Printed: asset("/images/products/nandini-printed-kurti.svg"),
  Festive: asset("/images/products/anokhi-chikankari-kurti.svg"),
  Straight: asset("/images/products/meera-straight-cotton-kurti.svg"),
};

export default function HomePage() {
  const newArrivals = products.filter((p) => p.badge === "New" || p.badge === "Bestseller").slice(0, 4);
  const bestsellers = products.filter((p) => p.badge === "Bestseller" || p.badge === "Restocked").slice(0, 4);

  return (
    <>
      <Hero />
      <Marquee />

      {/* Categories */}
      <section className="section-pad container" aria-labelledby="cat-heading">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Shop by mood</span>
            <h2 id="cat-heading">Find your everyday<br />silhouette</h2>
          </div>
          <p>Four small collections, one promise — pure cotton that breathes through Surat summers and festive evenings alike.</p>
        </Reveal>
        <div className="cat-grid">
          {categories
            .filter((c): c is Category => c !== "All")
            .map((cat, i) => (
              <Reveal key={cat} delay={i * 0.08}>
                <Link href={`/shop/?category=${encodeURIComponent(cat)}`} className="cat-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={categoryImages[cat]} alt={`${cat} kurtis`} loading="lazy" />
                  <span className="cat-label">
                    <h3>{cat}</h3>
                    <span>{products.filter((p) => p.category === cat).length} styles</span>
                  </span>
                </Link>
              </Reveal>
            ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-labelledby="new-heading">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Just landed</span>
            <h2 id="new-heading">New arrivals</h2>
          </div>
          <Link href="/shop/" className="btn btn-outline btn-sm">
            View all <ArrowRight size={15} />
          </Link>
        </Reveal>
        <div className="grid-products">
          {newArrivals.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.07}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story split */}
      <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-labelledby="story-heading">
        <div className="split">
          <Reveal className="split-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/story.svg")} alt="Inside the Lakshmi Kurti Collection atelier in Surat" loading="lazy" />
          </Reveal>
          <Reveal className="split-copy" delay={0.1}>
            <span className="eyebrow">From our atelier</span>
            <h2 id="story-heading">Stitched in Surat,<br />worn everywhere.</h2>
            <p>
              Every Lakshmi kurti begins as a roll of pure cotton in our Surat workshop —
              cut by hand, sewn in small batches, and checked thread by thread before it
              ever reaches your wardrobe.
            </p>
            <ul className="value-list">
              <li>
                <span className="v-icon"><Leaf size={18} /></span>
                <div>
                  <strong>Pure cotton, always</strong>
                  <p>No blends pretending to be cotton. Just breathable, honest fabric.</p>
                </div>
              </li>
              <li>
                <span className="v-icon"><Scissors size={18} /></span>
                <div>
                  <strong>Hand-finished details</strong>
                  <p>Pintucks, hand-guided embroidery and hems that are finished to last.</p>
                </div>
              </li>
              <li>
                <span className="v-icon"><ShoppingBag size={18} /></span>
                <div>
                  <strong>Made in small batches</strong>
                  <p>When a favourite sells out we restock it — that is the whole system.</p>
                </div>
              </li>
            </ul>
            <Link href="/our-story/" className="btn btn-primary">
              Read our story <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Lookbook banner */}
      <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-label="Festive edit lookbook">
        <Reveal>
          <div className="lookbook-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/lookbook.svg")} alt="" aria-hidden="true" loading="lazy" />
            <div className="lookbook-inner">
              <span className="eyebrow light">The festive edit</span>
              <h2>Zari light,<br />cotton soft</h2>
              <p>
                Chikankari ivories, bandhani dots and midnight chanderi with woven gold —
                festive pieces that stay light enough for a full day of celebrating.
              </p>
              <Link href="/shop/?category=Festive" className="btn btn-cream">
                Explore festive <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bestsellers */}
      <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-labelledby="best-heading">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Loved, restocked</span>
            <h2 id="best-heading">Bestsellers & restocks</h2>
          </div>
          <Link href="/shop/" className="btn btn-outline btn-sm">
            Shop all <ArrowRight size={15} />
          </Link>
        </Reveal>
        <div className="grid-products">
          {bestsellers.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.07}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews-band" aria-labelledby="reviews-heading">
        <div className="container section-pad">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Client love</span>
              <h2 id="reviews-heading">Worn & loved</h2>
            </div>
            <p>From our “Reviews” and “Happy Customer” highlights — thank you for letting us be part of your everyday.</p>
          </Reveal>
          <div className="grid-reviews">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} as="span" delay={i * 0.08}>
                <figure className="review-card" style={{ height: "100%" }}>
                  <span className="stars" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption className="review-who">
                    <strong>{t.name}</strong>
                    <span>{t.detail}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="container section-pad" aria-label="Store promises">
        <div className="trust-grid">
          {[
            { icon: <Leaf size={22} />, title: "Pure Cotton", text: "Breathable natural fabric, made for Indian summers." },
            { icon: <RotateCcw size={22} />, title: "7-Day Returns", text: site.policies.returns },
            { icon: <Truck size={22} />, title: "Fast Dispatch", text: site.policies.shipping },
            { icon: <ShoppingBag size={22} />, title: "Order on WhatsApp", text: "Message us your size and we’ll take it from there." },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="trust-item">
                <span className="t-icon">{item.icon}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visit */}
      <section className="container" id="visit" style={{ paddingBottom: "clamp(70px,9vw,120px)" }} aria-labelledby="visit-heading">
        <div className="visit-grid">
          <Reveal className="visit-card">
            <span className="eyebrow light">Visit us</span>
            <h2 id="visit-heading">The Surat showroom</h2>
            <address>
              {site.showroom.lines.map((line) => (
                <span key={line} style={{ display: "block" }}>{line}</span>
              ))}
            </address>
            <div className="visit-row">
              <Clock size={17} style={{ color: "var(--gold-soft)" }} />
              <span>{site.showroom.hours} · Open all week for fittings</span>
            </div>
            <div className="visit-row">
              <MapPin size={17} style={{ color: "var(--gold-soft)" }} />
              <span>Opposite Surat Civil Court, Athwalines</span>
            </div>
            <a
              href={showroomMapUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              style={{ marginTop: 28, alignSelf: "flex-start" }}
            >
              Get directions <ArrowRight size={16} />
            </a>
          </Reveal>
          <Reveal className="visit-media" delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/showroom.svg")} alt="Inside the Lakshmi Kurti Collection showroom, Surat" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
