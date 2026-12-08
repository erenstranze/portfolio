import { asset, site, socials } from "@/lib/site";
import { ArrowUpRight, DownloadIcon } from "./icons";
import { LocalClock } from "./LocalClock";

export function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-index">
            <b>06</b>
            <span>İletişim</span>
          </div>
          <span className="label">Müsait</span>
        </div>

        <div className="contact-top">
          <h2 className="contact-title reveal" id="contact-title">
            Bir fikir,
            <br />
            bir iş ya da
            <br />
            <em>merhaba.</em>
          </h2>
          <p className="contact-note reveal">
            Staj, junior front-end pozisyonu ya da birlikte üretmek
            istediğin bir fikir varsa yaz. Eskişehir&apos;den, ekranın diğer
            tarafına.
          </p>
        </div>

        <a className="contact-email reveal" href={`mailto:${site.email}`}>
          {site.email}
          <span aria-hidden="true">↗</span>
        </a>

        <div className="contact-grid">
          <div className="reveal">
            <div className="contact-meta">
              <span>
                Konum <b>{site.location}</b>
              </span>
              <span>
                Yerel saat <b><LocalClock /></b>
              </span>
              <span>
                Durum <b>Staj / junior</b>
              </span>
            </div>
            <div className="contact-meta">
              <span>
                Eğitim <b>{site.university}</b>
              </span>
              <span>
                Program <b>{site.program}</b>
              </span>
              <span>
                İngilizce <b>{site.english}</b>
              </span>
            </div>
            <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="button button--solid" href={asset(site.cv)} download>
                <DownloadIcon />
                CV indir
              </a>
              <a className="button" href={`mailto:${site.email}`}>
                E-posta gönder <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="social-list reveal">
            {socials.map((social) => (
              <a
                className="social-row"
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                <span>{social.label}</span>
                <span>
                  {social.handle} <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
