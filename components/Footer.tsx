import Link from "next/link";
import { asset, site, socials } from "@/lib/site";
import { ArrowUpRight, DownloadIcon } from "./icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <span>Son not / 2026</span>
        <a className="arrow-link" href="#top">
          Başa dön <ArrowUpRight />
        </a>
      </div>

      <div className="footer-bottom">
        <span>Eskişehir, Türkiye · {site.coordinates}</span>
        <span>
          Bu site Next.js, React, TypeScript ve Tailwind ile inşa edildi.
        </span>
        <span>© 2026</span>
      </div>

      <div className="footer-bottom">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 26px" }}>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {social.label}
            </a>
          ))}
          <a href={asset(site.cv)} download>
            <DownloadIcon style={{ display: "inline", verticalAlign: "-3px", marginRight: 6 }} />
            CV
          </a>
        </div>
        <Link href="/cv" className="arrow-link">
          CV sayfası <ArrowUpRight />
        </Link>
      </div>

      <div className="footer-sign">
        <span className="footer-sign-mark" aria-hidden="true">
          ✳
        </span>
        <span className="footer-sign-name">stranze design</span>
      </div>
    </footer>
  );
}
