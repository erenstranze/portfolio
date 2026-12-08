import { asset, site } from "@/lib/site";
import { ArrowDown, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Marquee } from "./Marquee";
import { Seal } from "./Seal";

const heroTags = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Figma",
  "Git",
  "Vercel",
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-meta">
        <span>Junior Front-End Developer / Portfolyo 2026</span>
        <span>
          Eskişehir, TR <span aria-hidden="true">·</span> {site.coordinates}
        </span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>

          <h1 className="hero-title" id="hero-title" aria-label="Eren Uçan">
            <span className="hero-title-line hero-title-line--sans">EREN</span>
            <span className="hero-title-line hero-title-line--serif">
              UÇAN<span className="hero-title-period">.</span>
            </span>
          </h1>

          <div className="hero-subrow">
            <p className="hero-role">
              <strong>Junior Front-End Developer</strong>
              <br />
              Tasarımın ve kodun kesiştiği yerde, insanların rahat kullandığı
              arayüzler kuruyorum.
            </p>
            <p className="hero-lead">
              Eskişehir&apos;de yaşıyorum. Anadolu Üniversitesi Front End
              öğrencisiyim. KozaNOVA Gayrimenkul&apos;ün sitesini tasarladım ve
              geliştirdim; şimdi yeni işler üretmeye devam ediyorum.
            </p>
          </div>

          <div className="hero-actions">
            <a className="button button--solid" href="#work">
              Seçili işler <ArrowDown />
            </a>
            <a className="button" href={asset(site.cv)} download>
              <DownloadIcon />
              CV indir
            </a>
            <div className="hero-socials" aria-label="Sosyal bağlantılar">
              <a
                className="icon-button"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profili"
              >
                <GitHubIcon />
              </a>
              <a
                className="icon-button"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profili"
              >
                <LinkedInIcon />
              </a>
              <a
                className="icon-button"
                href={`mailto:${site.email}`}
                aria-label="E-posta gönder"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-side">
          <div>
            <div className="avatar-wrap">
              <span className="avatar-ring" aria-hidden="true" />
              <span className="avatar">
                <img
                  src={asset("/images/eren-ucan-avatar.webp")}
                  alt="Eren Uçan"
                  width={420}
                  height={420}
                />
              </span>
            </div>
            <p className="avatar-note">Eskişehir · 2026</p>
          </div>
          <Seal />
        </div>
      </div>

      <div className="hero-foot">
        <a className="hero-scroll" href="#work">
          Keşfet <b aria-hidden="true">↓</b>
        </a>
        <span className="mono muted">WEB · TASARIM · KOD · MERAK</span>
      </div>

      <div className="hero-marquee">
        <Marquee
          items={heroTags}
          ariaLabel="Kullandığım teknolojiler"
        />
      </div>
    </section>
  );
}
