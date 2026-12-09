import Link from "next/link";
import Hero from "@/components/Hero";
import ExpandPanels from "@/components/ExpandPanels";
import StaySelector from "@/components/StaySelector";
import GuestVoices from "@/components/GuestVoices";
import Kinetic from "@/components/Kinetic";
import Img from "@/components/Img";
import articles from "@/data/articles.json";
import { driftA, driftB, EMAIL, journalCards, MAPS, programs, shortDate, spaceImgs, WA, waText } from "@/data/site";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Story: manifesto + facts beside a stacked photo pair */}
      <section id="story" className="frame story tone-2">
        <div className="story-copy">
          <Kinetic
            className="h2 quote"
            parts={[{ t: "Built to disappear into the jungle," }, { t: "not stand apart from it.", em: true }]}
          />
          <p className="lead" data-reveal="">
            Not a resort that added a garden. A jungle that was given six rooms.
          </p>
          <ul className="facts" data-reveal="0.1">
            <li>
              <strong>Seventy percent</strong>
              <span>of the land kept as natural jungle</span>
            </li>
            <li>
              <strong>Six cabins</strong>
              <span>built for depth, not scale</span>
            </li>
            <li>
              <strong>Every activity</strong>
              <span>shared with the local village</span>
            </li>
          </ul>
        </div>
        <div className="story-media">
          <figure className="ph" data-wipe="">
            <Img name="j-what" alt="Aerial view of a cabin hidden in the coconut jungle" sizes="(min-width: 1024px) 70vw, 180vw" className="pfx" parallax />
          </figure>
          <figure className="ph" data-wipe="">
            <Img name="space-6" alt="Cabin deck opening onto the jungle" sizes="(min-width: 1024px) 60vw, 120vw" className="pfx" parallax />
          </figure>
        </div>
      </section>

      {/* Experience: four expanding panels */}
      <section id="experience" className="frame experience">
        <div className="sec-head">
          <Kinetic className="h2" parts={[{ t: "Four things" }, { t: "we protect.", em: true }]} />
          <p className="lead" data-reveal="">
            Slow days, real village life and practice that grows out of the land.
          </p>
        </div>
        <ExpandPanels />
      </section>

      {/* The space: mosaic */}
      <section id="space" className="frame space tone-2">
        <div className="mosaic">
          <div className="mosaic-text">
            <Kinetic className="h2" parts={[{ t: "Nestled in one" }, { t: "living jungle.", em: true }]} />
            <p data-reveal="">
              Coconut palms, cacao trees and wild ground cover no designer planted. Rooms of recycled wood, with open
              windows instead of glass walls.
            </p>
          </div>
          {spaceImgs.map((s, k) => (
            <figure key={s.img} className={`ph m${k + 1}`} data-wipe="">
              <Img name={s.img} alt={s.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
            </figure>
          ))}
        </div>
      </section>

      {/* Programmes beside drifting guest moments */}
      <section id="programs" className="frame programs">
        <div className="drift" aria-hidden="true">
          {[driftA, driftB].map((col, c) => (
            <div key={c} className={`drift-col ${c ? "down" : "up"}`}>
              <div className="drift-track">
                {[...col, ...col].map((m, k) => (
                  <figure key={k} className="ph">
                    <Img name={m.img} alt="" sizes="100vw" cover={{ w: "21vw", h: "44vh" }} />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="prog-copy">
          <Kinetic
            className="h2"
            parts={[{ t: "Stays shaped by nature, wellness" }, { t: "and local connection.", em: true }]}
          />
          <ul className="prog-list">
            {programs.map((p, k) => (
              <li key={p.title} data-reveal={String(k * 0.08)}>
                <a
                  href={waText(`Hi Bali Secret Jungle, I would like to know more about the ${p.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="h3">{p.title}</span>
                  <span className="prog-line">{p.text}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stays: selector */}
      <section id="retreats" className="frame retreats tone-cream">
        <div className="sec-head">
          <Kinetic className="h2" parts={[{ t: "Latest stays" }, { t: "in the jungle.", em: true }]} />
          <p className="lead" data-reveal="">
            Every stay includes airport transfers, local meals and fresh coconut.
          </p>
        </div>
        <StaySelector />
      </section>

      {/* Guests */}
      <section id="guests" className="frame guests">
        <GuestVoices />
      </section>

      {/* Journal */}
      <section id="journal" className="frame journal tone-2">
        <div className="sec-head">
          <Kinetic className="h2" parts={[{ t: "Stories for slow mornings" }, { t: "and longer stays.", em: true }]} />
          <p className="lead" data-reveal="">
            Retreat updates, village reflections and quiet inspiration for a softer rhythm in Bali.
          </p>
        </div>
        <div className="stories">
          {articles.map((a, k) => {
            const c = journalCards[a.slug];
            return (
              <Link
                key={a.slug}
                href={`/journal/${a.slug}`}
                prefetch={false}
                className="story-card"
                data-reveal={String(k * 0.06)}
              >
                <span className={`sc-img${c.img === "j-poster" ? " contain" : ""}`}>
                  <Img name={c.img} alt={c.alt} sizes="(min-width: 1024px) 60vw, 100vw" />
                </span>
                <span className="sc-body">
                  <span className="sc-date">{shortDate(a.date)}</span>
                  <span className="sc-title">{a.title}</span>
                  <span className="sc-more">Read story</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Visit: last section, sized to share the screen with the footer */}
      <section id="visit" className="frame visit last">
        <figure className="visit-img ph">
          <Img name="hero-4" alt="Balinese cattle in the palm field beside the retreat" sizes="(min-width: 1024px) 70vw, 120vw" className="pfx" parallax />
        </figure>
        <div className="visit-copy">
          <div className="visit-head">
            <Kinetic className="h2" parts={[{ t: "Come and" }, { t: "slow down.", em: true }]} />
            <p className="lead" data-reveal="">
              Plan your stay with the team directly, or book through our partners.
            </p>
          </div>
          <div className="contact-grid">
            <a className="ct ct-wa" href={WA} target="_blank" rel="noopener noreferrer" data-reveal="0">
              <svg className="ct-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2L4 20z" />
                <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6l1-1.1 1.8.8-.4 1.6c-3.6.2-7-3.2-6.9-6.8l1.6-.4.8 1.8-1 1z" />
              </svg>
              <span className="ct-arrow" aria-hidden="true">↗</span>
              <span className="ct-body">
                <span className="ct-title">Chat on WhatsApp</span>
                <span className="ct-detail">+62 851 9556 4969</span>
              </span>
            </a>
            <a className="ct" href={`mailto:${EMAIL}`} data-reveal="0.06">
              <svg className="ct-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
              </svg>
              <span className="ct-arrow" aria-hidden="true">↗</span>
              <span className="ct-body">
                <span className="ct-title">Email us</span>
                <span className="ct-detail">{EMAIL}</span>
              </span>
            </a>
            <a className="ct" href={MAPS} target="_blank" rel="noopener noreferrer" data-reveal="0.12">
              <svg className="ct-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                <circle cx="12" cy="10" r="2.4" />
              </svg>
              <span className="ct-arrow" aria-hidden="true">↗</span>
              <span className="ct-body">
                <span className="ct-title">Tabanan, Bali</span>
                <span className="ct-detail">Open in Google Maps</span>
              </span>
            </a>
            <div className="ct ct-book" data-reveal="0.18">
              <svg className="ct-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15" rx="2" />
                <path d="M3.5 10h17M8 3v4M16 3v4" />
              </svg>
              <span className="ct-body">
                <span className="ct-title">Book through partners</span>
                <span className="ct-badges">
                  <a
                    href="https://bookretreats.com/organizers/o/putu-bali-secret-jungle"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bali Secret Jungle on BookRetreats"
                  >
                    <Img name="bookretreats" alt="BookRetreats" />
                  </a>
                  <a
                    href="https://www.tripaneer.com/o/bali-secret-jungle"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bali Secret Jungle on BookYogaRetreats"
                  >
                    <Img name="tripaneer" alt="BookYogaRetreats" />
                  </a>
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
