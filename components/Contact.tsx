import { asset, site, socials } from "@/lib/site";
import { ArrowUpRight, DownloadIcon } from "./icons";

const contactSocials = socials.filter((social) => social.href.startsWith("http"));

export function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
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
          <div className="contact-actions reveal">
            <a className="button button--solid" href={asset(site.cv)} download>
              <DownloadIcon />
              CV indir
            </a>
            <a className="button" href={`mailto:${site.email}`}>
              E-posta gönder <ArrowUpRight />
            </a>
          </div>

          <div className="social-list reveal">
            {contactSocials.map((social) => (
              <a
                className="social-row"
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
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
