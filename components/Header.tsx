"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Img from "./Img";
import { nav, WA } from "@/data/site";

export default function Header() {
  const path = usePathname();
  const onHome = path === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the menu item of the section in view (home only).
  useEffect(() => {
    if (!onHome) return;
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    document.querySelector<HTMLAnchorElement>("#mobile-menu a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={onHome ? "#home" : "/"} className="brand" aria-label="Bali Secret Jungle, home" onClick={() => setOpen(false)}>
          <Img name="logo" alt="Bali Secret Jungle Retreat" priority />
        </Link>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <a
              key={n.id}
              href={href(n.id)}
              className={active === n.id ? "is-active" : undefined}
              aria-current={active === n.id ? "location" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-gold header-cta" href={WA} target="_blank" rel="noopener noreferrer">
          Book a stay
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" data-open={open} hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.id} href={href(n.id)} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-gold" href={WA} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Book a stay on WhatsApp
        </a>
      </div>
    </header>
  );
}
