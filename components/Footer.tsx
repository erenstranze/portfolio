import Link from "next/link";
import { socials } from "@/lib/site";
import { ArrowUpRight } from "./icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <nav className="footer-links" aria-label="Alt bağlantılar">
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
          <Link href="/cv">CV sayfası</Link>
        </nav>

        <a className="footer-top-link" href="#top">
          Başa dön <ArrowUpRight />
        </a>
      </div>

      <div className="footer-meta">
        <span className="footer-copy">© 2026 Eren Uçan</span>
        <div className="footer-sign">
          <span className="footer-sign-mark" aria-hidden="true">
            ✳
          </span>
          <span className="footer-sign-name">stranze design</span>
        </div>
      </div>
    </footer>
  );
}
