import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import { nav, showroomMapUrl, site } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label={`${site.name} — home`}>
              <Logo size={52} />
              <span className="brand-text">
                <strong style={{ color: "#FCF8F1" }}>Lakshmi</strong>
                <small>Kurti Collection</small>
              </span>
            </Link>
            <p>
              {site.tagline}. Pure-cotton kurtis cut, stitched and finished in Surat —
              made for the way you actually live.
            </p>
          </div>

          <div>
            <h4>Shop</h4>
            <Link href="/shop/">All Kurtis</Link>
            <Link href="/shop/?category=Daily%20Wear">Daily Wear</Link>
            <Link href="/shop/?category=Printed">Printed</Link>
            <Link href="/shop/?category=Festive">Festive</Link>
            <Link href="/shop/?category=Straight">Straight</Link>
          </div>

          <div>
            <h4>Explore</h4>
            {nav.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>

          <div>
            <h4>Visit the Showroom</h4>
            <ul>
              {site.showroom.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <a
              href={showroomMapUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-flex", gap: 8, alignItems: "center", marginTop: 12, color: "#D9B878", fontWeight: 700 }}
            >
              <MapPin size={16} /> Get directions
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}. Demo storefront — sample catalogue.
          </span>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
            <Camera size={15} /> {site.instagramHandle}
          </span>
        </div>
      </div>
    </footer>
  );
}
