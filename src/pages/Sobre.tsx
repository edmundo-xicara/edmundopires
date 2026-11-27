import { CSSProperties, Fragment, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { HandMark } from "@/components/HandMark";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick } from "@/data/home";
import { sobreChapters, type SobreChapter, type SobrePhoto } from "@/data/sobre";
import { useReveal } from "@/lib/motion";
import "@/styles/sobre.css";

/** Sets the **words** between double asterisks in bold. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

/** A taped polaroid with a handwritten caption, and the photo credit when the license asks for one. */
function Polaroid({ photo, tilt, className = "" }: { photo: SobrePhoto; tilt: number; className?: string }) {
  const { language } = useLanguage();
  return (
    <figure className={`sobre-pol ${className}`} style={{ "--r": `${tilt}deg` } as CSSProperties}>
      {photo.href ? (
        <a
          href={photo.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`ph ${photo.shape ?? "portrait"}${photo.logo ? " logo" : ""}`}
          aria-label={`${pick(photo.alt, language)} (${language === "pt" ? "abre o site" : "opens the website"})`}
        >
          <img src={photo.src} alt="" loading="lazy" />
        </a>
      ) : (
        <div className={`ph ${photo.shape ?? "portrait"}${photo.logo ? " logo" : ""}`}>
          <img src={photo.src} alt={pick(photo.alt, language)} loading="lazy" />
        </div>
      )}
      <figcaption>{pick(photo.caption, language)}</figcaption>
      {photo.credit && (
        <small className="credit">
          {language === "pt" ? "Foto: " : "Photo: "}
          <a href={photo.credit.href} target="_blank" rel="noopener noreferrer">
            {photo.credit.author}
          </a>
          ,{" "}
          <a href={photo.credit.licenseHref} target="_blank" rel="noopener noreferrer">
            {photo.credit.license}
          </a>
        </small>
      )}
    </figure>
  );
}

/** Hand-drawn map of the three cities in the story. */
function Route() {
  const { language } = useLanguage();
  return (
    <svg className="sobre-route" viewBox="0 0 360 150" role="img" aria-label={language === "pt" ? "Mapa desenhado: Belo Horizonte, Conselheiro Lafaiete e Viçosa" : "Hand-drawn map: Belo Horizonte, Conselheiro Lafaiete and Viçosa"}>
      <path className="trail" d="M70 34 C 80 70, 100 100, 130 112 S 230 120, 296 62" />
      <circle cx="70" cy="34" r="6" />
      <text x="84" y="30">BH</text>
      <circle className="home" cx="130" cy="112" r="8" />
      <text x="90" y="142">C. Lafaiete</text>
      <circle cx="296" cy="62" r="6" />
      <text x="252" y="42">Viçosa</text>
    </svg>
  );
}

const TILTS = [-3, 2.5];

function Chapter({ ch, flip }: { ch: SobreChapter; flip: boolean }) {
  const { t, language } = useLanguage();
  const [ref, shown] = useReveal<HTMLElement>("0px 0px -20% 0px");
  const single = ch.photos.length === 1 && !ch.certs;

  return (
    <article ref={ref} className={`sobre-ch${flip ? " flip" : ""}${shown ? " in" : ""}`}>
      <span className="dot" aria-hidden />
      <div className="txt">
        <div className="k">
          <span className="yr">{ch.years}</span>
          <span className="pl">{pick(ch.place, language)}</span>
        </div>
        <h2>{pick(ch.title, language)}</h2>
        {ch.text.map((p, i) => (
          <p key={i}>
            <Rich text={pick(p, language)} />
          </p>
        ))}
        {ch.channels && (
          <ul className="sobre-chans">
            {ch.channels.map((c) => (
              <li key={c.name}>
                <img src={c.avatar} alt="" loading="lazy" />
                {c.name} <small>{pick(c.role, language)}</small>
              </li>
            ))}
          </ul>
        )}
        {ch.note && <span className="note">{pick(ch.note, language)}</span>}
        {ch.route && <Route />}
      </div>

      <div className={`pics${single ? " single" : ""}${ch.certs ? " with-certs" : ""}`}>
        {ch.photos.map((p, i) => (
          <Polaroid key={p.src} photo={p} tilt={single ? 2 : TILTS[i % 2]} />
        ))}
        {ch.certs && (
          <div className="sobre-certs" aria-label={t("sobre.certsLabel")}>
            {ch.certs.map((c, i) => (
              <a key={c.href} className="cert" href={c.href} target="_blank" rel="noopener noreferrer" style={{ "--r": `${[-4, 2, -1.5][i % 3]}deg` } as CSSProperties}>
                <span className="cert-k">{t("sobre.certKicker")}</span>
                <strong>{pick(c.title, language)}</strong>
                <span className="cert-m">
                  {c.courses} {t("sobre.courses")} · {c.hours} h
                </span>
                <span className="cert-f">
                  <span>{pick(c.date, language)}</span>
                  <span>{t("sobre.certSee")} ↗</span>
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * "Quem sou eu": the story in chapters along a line that fills as you scroll, each with its polaroids.
 * Content lives in src/data/sobre.ts; the page chrome in the language file.
 */
const Sobre = () => {
  const { t } = useLanguage();
  const story = useRef<HTMLElement>(null);
  const fill = useRef<HTMLElement>(null);
  const [endRef, endShown] = useReveal<HTMLDivElement>();

  // the rail fills up to the middle of the screen
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = story.current?.getBoundingClientRect();
      if (!r || !fill.current) return;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Layout>
      <section className="sobre-hero container-wide px-5 md:px-12 lg:px-20">
        <div>
          <p className="sobre-mono text-primary">{t("sobre.kicker")}</p>
          <h1>
            {t("sobre.titleA")} <HandMark variant="hl">{t("sobre.titleMark")}</HandMark>
          </h1>
          <p className="lede">
            <Rich text={t("sobre.lede")} />
          </p>
          <div className="chips">
            <span>Conselheiro Lafaiete → Viçosa → BH</span>
            <span>dev + audiovisual</span>
          </div>
        </div>
        <Polaroid
          className="hero-pol"
          tilt={3}
          photo={{ src: "/contact/edmundo.webp", alt: { pt: t("sobre.photoAlt"), en: t("sobre.photoAlt") }, caption: { pt: t("sobre.photoCaption"), en: t("sobre.photoCaption") } }}
        />
      </section>

      <section ref={story} className="sobre-story container-wide px-5 md:px-12 lg:px-20" aria-label={t("sobre.storyLabel")}>
        <div className="rail" aria-hidden>
          <i ref={fill} />
        </div>
        {sobreChapters.map((ch, i) => (
          <Chapter key={ch.id} ch={ch} flip={i % 2 === 1} />
        ))}
      </section>

      <section className="container-wide px-5 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div ref={endRef} className={`sobre-end${endShown ? " in" : ""}`}>
          <h2>
            {t("sobre.endA")} <em>{t("sobre.endMark")}</em>
          </h2>
          <p>{t("sobre.endText")}</p>
          <div className="cta">
            <Link to="/lab" className="btn-solid">
              {t("sobre.endLab")} →
            </Link>
            <Link to="/contato" className="btn-line">
              {t("sobre.endTalk")}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Sobre;
