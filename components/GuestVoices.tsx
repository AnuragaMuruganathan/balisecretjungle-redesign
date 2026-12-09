"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import Img from "./Img";
import Kinetic from "./Kinetic";
import { guests } from "@/data/site";

// Guest photo + quote. Rotates on its own (pauses while hovered or focused); faces pick a guest.
export default function GuestVoices() {
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const g = guests[a];

  useEffect(() => {
    if (hold || reduce) return;
    const id = window.setTimeout(() => setA((n) => (n + 1) % guests.length), 7000);
    return () => window.clearTimeout(id);
  }, [a, hold, reduce]);

  return (
    <div
      className="voices"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      <div className="voice-photo">
        <AnimatePresence initial={false}>
          <motion.div
            key={g.name}
            className="voice-photo-in"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Img name={g.img} alt={g.alt} sizes="(min-width: 1024px) 45vw, 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="voice-copy">
        <Kinetic className="h2" parts={[{ t: "What guests" }, { t: "carry home.", em: true }]} />
        <div className="voice-quote" aria-live={hold ? "polite" : "off"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={g.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <blockquote>“{g.quote}”</blockquote>
              <figcaption>
                <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span> {g.name}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="faces" role="group" aria-label="Choose a guest review">
          {guests.map((x, k) => (
            <button key={x.name} className="face" aria-pressed={a === k} onClick={() => setA(k)}>
              <Img name={x.img} alt="" sizes="96px" />
              <span>{x.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
