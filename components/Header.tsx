"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset, site, socials } from "@/lib/site";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const navItems = [
  { label: "İşler", href: "/#work", short: "01" },
  { label: "Hakkımda", href: "/#about", short: "02" },
  { label: "Yetenekler", href: "/#skills", short: "03" },
  { label: "Lab", href: "/#lab", short: "04" },
  { label: "İletişim", href: "/#contact", short: "05" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const isHome = pathname === "/";

  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Eren Uçan, ana sayfa">
          EREN<span>.</span>
        </Link>
        <span className="header-note">Portfolyo / 2026</span>

        <nav className="site-nav" aria-label="Ana menü">
          {navItems.map((item) => (
            <a key={item.href} href={isHome ? item.href.replace("/", "") : item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="button header-cta"
          href={asset(site.cv)}
          download
          aria-label="CV'yi indir"
        >
          <DownloadIcon />
          CV
        </a>

        <button
          ref={buttonRef}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Kapat" : "Menü"}</span>
          <i aria-hidden="true" />
        </button>
      </header>

      <div
        className="mobile-menu"
        id="mobile-menu"
        data-open={open}
        ref={menuRef}
        aria-hidden={!open}
      >
        <nav aria-label="Mobil menü">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={isHome ? item.href.replace("/", "") : item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <span>{item.short}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-menu-foot">
          <a className="arrow-link" href={`mailto:${site.email}`}>
            <MailIcon />
            E-posta
          </a>
          <a
            className="arrow-link"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            className="arrow-link"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a className="arrow-link" href={asset(site.cv)} download>
            <DownloadIcon />
            CV
          </a>
        </div>
      </div>
    </>
  );
}
