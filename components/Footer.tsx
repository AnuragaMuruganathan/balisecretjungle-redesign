import Link from "next/link";
import Img from "./Img";
import FooterHeight from "./FooterHeight";
import { EMAIL, INSTAGRAM, MAPS, WA } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <FooterHeight />
      <div className="footer-inner">
        <Link href="/" className="footer-brand" aria-label="Bali Secret Jungle, home">
          <Img name="logo" alt="Bali Secret Jungle Retreat" />
        </Link>
        <nav className="footer-col" aria-label="Footer">
          <Link href="/#story">Story</Link>
          <Link href="/#retreats">Retreats</Link>
          <Link href="/#journal">Journal</Link>
        </nav>
        <div className="footer-col">
          <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div className="footer-col footer-place">
          <span>Tabanan, Bali, Indonesia</span>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
      </div>
      <p className="footer-legal">© 2026 Bali Secret Jungle. Eco-retreat sanctuary.</p>
    </footer>
  );
}
