"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { heroSlides, WA } from "@/data/site";

const WORDS: { t: string; em?: boolean }[] = [
  { t: "Less" },
  { t: "noise," },
  { t: "more", em: true },
  { t: "life", em: true },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false); // hover / keyboard focus
  const [onScreen, setOnScreen] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const next = (i + 1) % heroSlides.length;

  // Only advance while the hero is visible.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance; pauses on hover, focus, off-screen, hidden tab and reduced motion (no visible controls).
  useEffect(() => {
    if (reduce || held || !onScreen) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setI((n) => (n + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearTimeout(id);
  }, [i, reduce, held, onScreen]);

  return (
    <section
      ref={ref}
      id="home"
      className="frame hero"
      aria-label="Bali Secret Jungle"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div className="hero-copy">
        <div className="hero-top">
          {/* CSS-driven reveal: visible in the server HTML, no JS needed for the LCP heading. */}
          <h1 className="h1" aria-label="Less noise, more life">
            {WORDS.map((w, k) => (
              <span key={w.t} className={w.em ? "em" : undefined} aria-hidden="true">
                <span className="w">
                  <span className="rise" style={{ animationDelay: `${100 + k * 80}ms` }}>
                    {w.t}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <div className="hero-sub">
            <p className="lead">
              A private eco-retreat in Tabanan for slow living, nature, wellness and meaningful local experiences.
            </p>
            <div className="btn-row">
              <a className="btn btn-gold" href="#retreats">
                View retreats
              </a>
              <a className="btn btn-line" href={WA} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="hero-thumbs" role="group" aria-label="Choose a photo">
          {heroSlides.map((s, k) => (
            <button key={s.img} className="thumb" aria-label={s.alt} aria-pressed={k === i} onClick={() => setI(k)}>
              <Img name={s.img} alt="" sizes="(min-width: 1024px) 30vw, 40vw" eager />
            </button>
          ))}
        </div>
      </div>

      <div className="hero-media">
        {/* Next slide waits underneath, already decoded, so the crossfade never shows a blank frame. */}
        <div className="hero-slide" key={`pre-${next}`} aria-hidden="true" style={{ opacity: 0 }}>
          <div className="kb">
            <Img name={heroSlides[next].img} alt="" sizes="(min-width: 1024px) 100vw, 200vw" eager />
          </div>
        </div>
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="hero-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <motion.div
              className="kb"
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 7, ease: "linear" }}
            >
              <Img
                name={heroSlides[i].img}
                alt={heroSlides[i].alt}
                sizes="(min-width: 1024px) 100vw, 200vw"
                priority={i === 0}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
