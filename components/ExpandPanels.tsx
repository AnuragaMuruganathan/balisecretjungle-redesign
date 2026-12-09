"use client";
import { useState } from "react";
import Img from "./Img";
import { experiences } from "@/data/site";

// Four photo panels; the active one widens (flex-grow transition) and shows its line of copy.
export default function ExpandPanels() {
  const [a, setA] = useState(0);
  return (
    <div className="panels">
      {experiences.map((e, k) => (
        <button
          key={e.title}
          type="button"
          className="panel"
          data-active={a === k}
          aria-expanded={a === k}
          onMouseEnter={() => setA(k)}
          onFocus={() => setA(k)}
          onClick={() => setA(k)}
        >
          <Img name={e.img} alt={e.alt} sizes="100vw" cover={{ w: "44vw", h: "72vh" }} />
          <span className="panel-text">
            <span className="h3">{e.title}</span>
            <span className="panel-line">{e.text}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
