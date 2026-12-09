"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Scroll-triggered motion. Rules: transform/opacity only, play once, everything stays inside its
// own (overflow: clip) section, no pinning. Reduced-motion visitors get the static layout.
export default function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Cache Components keeps recently visited routes mounted but hidden; animate the visible one.
    const root = Array.from(document.querySelectorAll("main")).find((m) => m.getClientRects().length > 0);
    if (!root) return;

    const ctx = gsap.context(() => {
      // Word-by-word heading rise, inside each word's mask.
      root.querySelectorAll<HTMLElement>("[data-words]").forEach((h) => {
        gsap.from(h.querySelectorAll(".w > span"), {
          yPercent: 110,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.045,
          scrollTrigger: { trigger: h, start: "top 92%", once: true },
        });
      });

      // Soft rise for copy blocks and cards.
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          delay: Number(el.dataset.reveal || 0),
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });

      // Photo frames open with a clip wipe.
      root.querySelectorAll<HTMLElement>("[data-wipe]").forEach((el, i) => {
        gsap.from(el, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.6,
          ease: "power3.inOut",
          delay: (i % 6) * 0.05,
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });

      // Gentle parallax inside clipped frames (image is pre-scaled so no edge shows).
      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [path]);

  return null;
}
