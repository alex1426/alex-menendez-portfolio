"use client";

import { useEffect, useState } from "react";
import { AmbientProvider } from "@/components/ambient-context";
import AmbientPlayer from "@/components/ambient-player";
import Constellation from "@/components/constellation";
import TechIcon from "@/components/tech-icon";
import { copy, type Locale } from "@/data/copy";
import {
  ECHO_CITY_URL,
  EMAIL,
  events,
  GITHUB_URL,
  HISTORY_GAME_URL,
  LINKEDIN_URL,
  courses,
  techGroups,
  type CommunityEvent,
  type TechGroupId,
} from "@/data/site";

const PREVIEW_COUNT = 9;
const mailto = `mailto:${EMAIL}`;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const LANG_KEY = "am-lang";

function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <span className="mote m1">✳</span>
      <span className="mote m2">✳</span>
      <span className="mote m3">✳</span>
      <span className="mote m4">✳</span>
      <span className="mote m5">✳</span>
      <span className="mote m6">+</span>
      <span className="mote m7">+</span>
      <span className="mote m8">✳</span>
      <span className="dust d1" />
      <span className="dust d2" />
      <span className="dust d3" />
      <span className="dust d4" />
      <span className="dust d5" />
      <span className="orbit-mini o1" />
      <span className="orbit-mini o2" />
    </div>
  );
}

function techGroupLabel(t: (typeof copy)[Locale], id: TechGroupId) {
  if (id === "languages") return t.techLanguages;
  if (id === "frameworks") return t.techFrameworks;
  if (id === "databases") return t.techDatabases;
  if (id === "creative") return t.techCreative;
  if (id === "versions") return t.techVersions;
  return t.techTools;
}

function fillMarquee(items: string[], min = 10) {
  const filled = [...items];
  while (filled.length < min) filled.push(...items);
  return filled;
}

function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              id={`faq-trigger-${index}`}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              {item.q}
              <span aria-hidden="true">+</span>
            </button>
            <div className="faq-body" id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-trigger-${index}`}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function EventCard({ event }: { event: CommunityEvent }) {
  return (
    <article className="event-card" tabIndex={0}>
      <div className="event-date">
        <strong>{event.day}</strong>
        <span>{event.month}</span>
      </div>
      <div className="event-info">
        <span className="event-type">
          {event.kind} · {event.year}
        </span>
        <h3>{event.title}</h3>
        <p>{event.place}</p>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("es");
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[locale];
  const visibleEvents = events.slice(0, showAllEvents ? events.length : PREVIEW_COUNT);

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "es") setLocale(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(LANG_KEY, locale);
  }, [locale]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [locale]);

  return (
    <AmbientProvider>
      <a className="skip-link" href="#work">
        {t.skip}
      </a>
      <AmbientPlayer
        labelOn={t.soundOn}
        labelOff={t.soundOff}
        ariaOn={t.soundAriaOn}
        ariaOff={t.soundAriaOff}
      />
      <Atmosphere />
      <div className="noise" aria-hidden="true" />
      <main>
        <header className={`nav-shell${menuOpen ? " is-open" : ""}`}>
          <a className="brand" href="#top" aria-label={t.brand} onClick={() => setMenuOpen(false)}>
            A<span>/</span>M
          </a>
          <nav aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
            <a href="#work" onClick={() => setMenuOpen(false)}>
              {t.navWork}
            </a>
            <a href="#path" onClick={() => setMenuOpen(false)}>
              {t.navPath}
            </a>
            <a href="#community" onClick={() => setMenuOpen(false)}>
              {t.navCommunity}
            </a>
            <a href="#sky" onClick={() => setMenuOpen(false)}>
              {t.navSky}
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              {t.navAbout}
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              {t.navFaq}
            </a>
            <a className="nav-contact-mobile" href="#contact" onClick={() => setMenuOpen(false)}>
              {t.navTalk} <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <div className="nav-end">
            <div className="lang-toggle" role="group" aria-label={t.langAria}>
              <button
                type="button"
                className={locale === "es" ? "is-active" : ""}
                onClick={() => setLocale("es")}
                aria-pressed={locale === "es"}
              >
                {t.langEs}
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={locale === "en" ? "is-active" : ""}
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
              >
                {t.langEn}
              </button>
            </div>
            <a className="nav-contact" href="#contact">
              {t.navTalk} <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="nav-burger"
              aria-expanded={menuOpen}
              aria-label={
                menuOpen
                  ? locale === "es"
                    ? "Cerrar menú"
                    : "Close menu"
                  : locale === "es"
                    ? "Abrir menú"
                    : "Open menu"
              }
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </header>

        <section className="hero" id="top">
          <div className="hero-star star-one" aria-hidden="true">
            ✳
          </div>
          <div className="hero-star star-two" aria-hidden="true">
            ✳
          </div>
          <div className="hero-content">
            <p className="eyebrow reveal">
              <span className="live-dot" aria-hidden="true" /> {t.heroEyebrow}
            </p>
            <h1 className="reveal">
              {t.heroTitleLead}
              <br />
              <em>Alex.</em>
              <span className="hero-comma" aria-hidden="true">
                —
              </span>
            </h1>
            <div className="hero-bottom reveal">
              <p>{t.heroLead}</p>
              <a className="discover-link" href="#work">
                {t.discover} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-side-note">{t.sideNote}</div>
          <div className="hero-orbit" aria-hidden="true">
            <span>{t.orbit}</span>
          </div>
        </section>

        <section className="intro-strip" aria-hidden="true">
          <span>{t.stripLeft}</span>
          <span>{t.stripRight}</span>
        </section>

        <section className="work-section page-pad" id="work">
          <div className="section-title reveal">
            <div>
              <p className="eyebrow">{t.workEyebrow}</p>
              <h2>
                {t.workTitle}
                <br />
                <em>{t.workTitleEm}</em>
              </h2>
            </div>
            <p className="section-aside">{t.workAside}</p>
          </div>

          <article className="feature-project reveal">
            <a className="echo-preview" href={ECHO_CITY_URL} {...external} aria-label={t.echoAria}>
              <div className="preview-top">
                <span>EC / MAPA DE APRENDIZAJE</span>
                <span>EXPLORAR ↗</span>
              </div>
              <div className="echo-map">
                <div className="map-grid" />
                <svg className="map-route" viewBox="0 0 800 460" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M82 328 C150 315 124 225 220 226 S318 350 385 292 S464 145 520 170 S620 310 713 115" />
                </svg>
                <span className="map-node node-a">
                  <b>01</b>
                  <small>A1 · CAFÉ</small>
                </span>
                <span className="map-node node-b">
                  <b>02</b>
                  <small>B1 · MERCADO</small>
                </span>
                <span className="map-node node-c">
                  <b>03</b>
                  <small>B2 · ENTREVISTA</small>
                </span>
                <span className="map-node node-d">
                  <b>06</b>
                  <small>C2 · ARCHIVO</small>
                </span>
                <div className="map-stamp">
                  ECHO
                  <br />
                  CITY
                </div>
                <div className="map-caption">
                  TU INGLÉS
                  <br />
                  TE MUEVE.
                </div>
              </div>
              <div className="preview-bottom">
                <span>01—06 / SEIS DISTRITOS</span>
                <span>
                  A1 — C2 <i>✳</i>
                </span>
              </div>
            </a>
            <div className="feature-copy">
              <div>
                <p className="eyebrow">{t.echoEyebrow}</p>
                <h3>
                  Echo City<span>.</span>
                </h3>
                <p className="project-description">{t.echoBody}</p>
                <div className="chip-row">
                  <span>A1 → C2</span>
                  <span>6 MÓDULOS</span>
                  <span>DIÁLOGOS</span>
                  <span>MINIJUEGOS</span>
                </div>
              </div>
              <a className="arrow-link" href={ECHO_CITY_URL} {...external}>
                {t.echoVisit} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article className="game-project reveal">
            <a className="history-preview" href={HISTORY_GAME_URL} {...external} aria-label={t.historyAria}>
              <div className="preview-top">
                <span>HG / ARCHIVO DE PARTIDA</span>
                <span>JUGAR ↗</span>
              </div>
              <div className="history-art">
                <div className="sun-disc" aria-hidden="true" />
                <span className="history-year">
                  PARTIDA
                  <br />
                  <small>UN EVENTO · UNA FECHA</small>
                </span>
                <div className="history-card">
                  <span>¿LISTO PARA EL RETO?</span>
                  <strong>
                    La historia
                    <br />
                    <em>está en juego.</em>
                  </strong>
                  <b>
                    INICIAR PARTIDA <i>→</i>
                  </b>
                </div>
                <span className="history-mark">
                  H
                  <br />
                  G
                </span>
              </div>
              <div className="preview-bottom">
                <span>02 / MEMORIA DE FUEGO</span>
                <span>
                  HISTORY GAME <i>✳</i>
                </span>
              </div>
            </a>
            <div className="game-copy">
              <p className="eyebrow">{t.historyEyebrow}</p>
              <h3>
                History
                <br />
                <em>Game.</em>
              </h3>
              <p className="project-description">{t.historyBody}</p>
              <div className="chip-row">
                <span>JUEGO INTERACTIVO</span>
                <span>WEB</span>
              </div>
              <a className="arrow-link" href={HISTORY_GAME_URL} {...external}>
                {t.historyPlay} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className="path-section page-pad" id="path">
          <div className="section-title reveal">
            <div>
              <p className="eyebrow">{t.pathEyebrow}</p>
              <h2>
                {t.pathTitle}
                <br />
                <em>{t.pathTitleEm}</em>
              </h2>
            </div>
          </div>

          <div className="path-block reveal">
            <p>{t.skillsLabel}</p>
            {techGroups.map((group, index) => {
              const loop = fillMarquee(group.items);
              return (
                <div className="skill-group" key={group.id}>
                  <p>{techGroupLabel(t, group.id)}</p>
                  <div className={`marquee skill-marquee${index % 2 ? " is-reverse" : ""}`}>
                    <div className="marquee-track">
                      <div className="marquee-group">
                        {loop.map((tech, i) => (
                          <span className="skill-chip-shell" key={`${tech}-${i}`}>
                            <span className="skill-chip" tabIndex={0} data-tech={tech}>
                              <TechIcon name={tech} />
                              {tech}
                            </span>
                          </span>
                        ))}
                      </div>
                      <div className="marquee-group" aria-hidden="true">
                        {loop.map((tech, i) => (
                          <span className="skill-chip-shell" key={`clone-${tech}-${i}`}>
                            <span className="skill-chip" data-tech={tech}>
                              <TechIcon name={tech} />
                              {tech}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="path-block reveal">
            <p>{t.expLabel}</p>
            <article className="exp-card">
              <span>{t.expDates}</span>
              <h3>
                {t.expRole}
                <br />
                <em>{t.expCompany}</em>
              </h3>
              <p>{t.expPlace}</p>
              <p className="exp-note">{t.expNote}</p>
            </article>
          </div>

          <div className="path-block reveal">
            <p>{t.eduLabel}</p>
            <article className="exp-card">
              <span>{t.eduDates}</span>
              <h3>
                {t.eduDegree}
                <br />
                <em>{t.eduSchool}</em>
              </h3>
            </article>
          </div>

          <div className="path-block reveal">
            <p>{t.coursesLabel}</p>
            <div className="marquee badge-marquee">
              <div className="marquee-track">
                <div className="marquee-group">
                  {courses.map((badge) => (
                    <div
                      className="badge"
                      tabIndex={0}
                      key={`${badge.issuer}-${badge.title}-${badge.year}`}
                      onMouseDown={(event) => event.preventDefault()}
                    >
                      <b>{badge.issuer}</b>
                      <strong>{badge.title}</strong>
                      <span>
                        {badge.month[locale]} {badge.year}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="marquee-group" aria-hidden="true">
                  {courses.map((badge) => (
                    <div className="badge" key={`clone-${badge.issuer}-${badge.title}-${badge.year}`}>
                      <b>{badge.issuer}</b>
                      <strong>{badge.title}</strong>
                      <span>
                        {badge.month[locale]} {badge.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {t.platziNote ? <p className="platzi-note">{t.platziNote}</p> : null}
          </div>
        </section>

        <section className="community-section page-pad" id="community">
          <div className="community-heading reveal">
            <div>
              <p className="eyebrow">{t.communityEyebrow}</p>
              <h2>
                {t.communityTitle}
                <br />
                <em>{t.communityTitleEm}</em>
              </h2>
            </div>
            <p>{t.communityLead}</p>
          </div>
          <div className="community-feature reveal">
            <div className="community-count">
              <strong>{events.length}</strong>
              <span>{t.communityCount}</span>
              <span className="community-spark" aria-hidden="true">
                ✳
              </span>
            </div>
            <div className="community-note">
              <span>{t.communityKicker}</span>
              <h3>
                {t.communityHeadline}
                <br />
                <em>{t.communityHeadlineEm}</em>
              </h3>
            </div>
          </div>
          <div className="event-grid">
            {visibleEvents.map((event) => (
              <EventCard key={`${event.year}-${event.month}-${event.day}-${event.title}`} event={event} />
            ))}
          </div>
          <button
            type="button"
            className="show-events"
            onClick={() => setShowAllEvents((current) => !current)}
            aria-expanded={showAllEvents}
          >
            {showAllEvents ? t.showLess : t.showMore}{" "}
            <span aria-hidden="true">{showAllEvents ? "↑" : "↓"}</span>
          </button>
        </section>

        <Constellation
          locale={locale}
          eyebrow={t.skyEyebrow}
          title={t.skyTitle}
          titleEm={t.skyTitleEm}
          lead={t.skyLead}
          hint={t.skyHint}
          stationAria={t.stationAria}
          stationLabels={{
            mist: t.stationMist,
            orbit: t.stationOrbit,
            embers: t.stationEmbers,
          }}
        />

        <section className="about-section page-pad" id="about">
          <p className="eyebrow reveal">{t.aboutEyebrow}</p>
          <div className="about-layout">
            <h2 className="reveal">
              {t.aboutTitle}
              <br />
              <em>{t.aboutTitleEm}</em>
            </h2>
            <div className="about-text reveal">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>{t.aboutBody}</p>
              <div className="about-signoff">
                SAN SALVADOR, EL SALVADOR <span aria-hidden="true">✳</span>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section page-pad" id="faq">
          <div className="section-title">
            <div>
              <p className="eyebrow reveal">{t.faqEyebrow}</p>
              <h2 className="reveal">
                {t.faqTitle}
                <br />
                <em>{t.faqTitleEm}</em>
              </h2>
            </div>
          </div>
          <FaqList key={locale} items={t.faq} />
        </section>

        <footer className="contact-section page-pad" id="contact">
          <div className="contact-eyebrow">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <span>{t.contactAvailable}</span>
          </div>
          <h2>
            {t.contactTitle}
            <br />
            <em>{t.contactTitleEm}</em>
          </h2>
          <div className="contact-bottom">
            <div>
              <p>{t.contactBody}</p>
              <a className="contact-cta" href={mailto}>
                {t.contactCta} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-links">
              <a href={mailto}>{EMAIL.toUpperCase()} ↗</a>
              <a href={GITHUB_URL} {...external}>
                GITHUB ↗
              </a>
              <a href={LINKEDIN_URL} {...external}>
                LINKEDIN ↗
              </a>
            </div>
          </div>
          <div className="footer-line">
            <span>{t.footer}</span>
            <a href="#top">{t.backTop}</a>
          </div>
        </footer>
      </main>
    </AmbientProvider>
  );
}
