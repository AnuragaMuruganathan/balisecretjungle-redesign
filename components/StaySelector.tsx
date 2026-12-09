"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import Img from "./Img";
import { idr, stays, waText } from "@/data/site";

export default function StaySelector() {
  const [a, setA] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const s = stays[a];

  const choose = (k: number, fromKey = false) => {
    setA(k);
    if (fromKey) tabs.current[k]?.focus();
    // On phones the detail panel sits below the list: bring it into view after a tap.
    else if (window.innerWidth < 1024) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };

  // ARIA tabs pattern: arrows / Home / End move between stays.
  const onKey = (e: KeyboardEvent) => {
    const last = stays.length - 1;
    const map: Record<string, number> = {
      ArrowDown: a === last ? 0 : a + 1,
      ArrowRight: a === last ? 0 : a + 1,
      ArrowUp: a === 0 ? last : a - 1,
      ArrowLeft: a === 0 ? last : a - 1,
      Home: 0,
      End: last,
    };
    if (e.key in map) {
      e.preventDefault();
      choose(map[e.key], true);
    }
  };

  return (
    <div className="stays">
      <div className="stay-list" role="tablist" aria-label="Retreat stays" aria-orientation="vertical" onKeyDown={onKey}>
        {stays.map((x, k) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            role="tab"
            id={`stay-tab-${x.id}`}
            aria-selected={a === k}
            aria-controls="stay-panel"
            tabIndex={a === k ? 0 : -1}
            className="stay-tab"
            onClick={() => choose(k)}
          >
            <span className="stay-len">{x.length}</span>
            <span className="stay-title">{x.title}</span>
            <span className="stay-price">From {idr(x.price)}</span>
          </button>
        ))}
      </div>

      <div
        ref={panel}
        className="stay-panel"
        id="stay-panel"
        role="tabpanel"
        aria-labelledby={`stay-tab-${s.id}`}
        tabIndex={0}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={s.id}
            className="stay-card"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="stay-img">
              <Img name={s.img} alt={s.alt} sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
            <div className="stay-info">
              <div className="stay-head">
                <h3 className="h3">{s.full}</h3>
                <p className="stay-sum">{s.summary}</p>
              </div>
              <ul className="incl">
                {s.inclusions.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="stay-foot">
                <p className="price">
                  <span>From</span> {idr(s.price)}
                </p>
                <a
                  className="btn btn-gold"
                  href={waText(`Hi Bali Secret Jungle, I would like to book ${s.full}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book now
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
