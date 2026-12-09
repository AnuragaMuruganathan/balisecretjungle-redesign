import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import Kinetic from "@/components/Kinetic";
import articles from "@/data/articles.json";
import { journalCards, shortDate } from "@/data/site";

type Block = { t: string; x: string };
type Article = { slug: string; title: string; date: string; read: string; author: string; blocks: Block[] };
const all = articles as Article[];

export function generateStaticParams() {
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = all.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: journalCards[a.slug].excerpt };
}

// Group consecutive list items so they render inside one <ul>.
function render(blocks: Block[]) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (list.length) out.push(<ul key={`u${k}`}>{list.map((l, i) => <li key={i}>{l}</li>)}</ul>);
    list = [];
  };
  blocks.forEach((b, k) => {
    if (b.t === "li") return void list.push(b.x);
    flush(k);
    if (b.t === "h2") out.push(<h2 key={k}>{b.x}</h2>);
    else if (b.t === "h3") out.push(<h3 key={k}>{b.x}</h3>);
    else out.push(<p key={k}>{b.x}</p>);
  });
  flush(blocks.length);
  return out;
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const a = all.find((x) => x.slug === slug);
  if (!a) notFound();
  const card = journalCards[a.slug];
  const more = all.filter((x) => x.slug !== a.slug).slice(0, 4);

  return (
    <main>
      <section className="frame article-hero tone-2">
        <div className="ah-copy">
          <Kinetic as="h1" className="h2" parts={[{ t: a.title }]} />
          <p className="ah-meta" data-reveal="">
            {a.date}. {a.read}. Written by {a.author}.
          </p>
          <p className="lead" data-reveal="0.05">
            {card.excerpt}
          </p>
          <Link href="/#journal" className="btn btn-line back" data-reveal="0.1">
            All stories
          </Link>
        </div>
        <figure className={`ah-img ph${card.img === "j-poster" ? " contain" : ""}`}>
          <Img name={card.img} alt={card.alt} sizes="(min-width: 1024px) 100vw, 180vw" priority />
        </figure>
      </section>

      <section className="article-body">
        <div className="prose">{render(a.blocks)}</div>
      </section>

      <section className="frame last more-stories">
        <div className="sec-head">
          <Kinetic className="h2" parts={[{ t: "More notes" }, { t: "from the retreat.", em: true }]} />
          <Link href="/#retreats" className="btn btn-gold">
            View retreats
          </Link>
        </div>
        <div className="stories four">
          {more.map((m) => {
            const c = journalCards[m.slug];
            return (
              <Link key={m.slug} href={`/journal/${m.slug}`} prefetch={false} className="story-card">
                <span className={`sc-img${c.img === "j-poster" ? " contain" : ""}`}>
                  <Img name={c.img} alt={c.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
                </span>
                <span className="sc-body">
                  <span className="sc-date">{shortDate(m.date)}</span>
                  <span className="sc-title">{m.title}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
