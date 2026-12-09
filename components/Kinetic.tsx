import type { JSX } from "react";

type Part = { t: string; em?: boolean; br?: boolean };

// Heading split into word masks; ScrollFx lifts each word inside its own line box (no layout shift).
export default function Kinetic({
  as: Tag = "h2",
  parts,
  className,
  id,
}: {
  as?: keyof JSX.IntrinsicElements;
  parts: Part[];
  className?: string;
  id?: string;
}) {
  return (
    <Tag className={className} id={id} data-words="" aria-label={parts.map((p) => p.t).join(" ")}>
      {parts.map((p, i) => (
        <span key={i} className={p.em ? "em" : undefined} aria-hidden="true">
          {p.t.split(" ").map((w, j) => (
            <span key={j}>
              <span className="w">
                <span>{w}</span>
              </span>{" "}
            </span>
          ))}
          {p.br && <br />}
        </span>
      ))}
    </Tag>
  );
}
