import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asset, projects, site } from "@/lib/site";
import { ArrowUpRight, GitHubIcon } from "@/components/icons";

const project = projects.find((item) => item.slug === "kozanova");

export const metadata: Metadata = {
  title: "KozaNOVA Gayrimenkul — Case study",
  description:
    "Eren Uçan'ın KozaNOVA Gayrimenkul için tasarladığı ve geliştirdiği kurumsal web sitesi: TR/EN dil sistemi, ilan vitrini, blog ve SEO.",
  alternates: {
    canonical: `${site.url}work/kozanova/`,
  },
};

export default function KozanovaCaseStudy() {
  if (!project) notFound();

  return (
    <article>
      <header className="case-hero">
        <div className="container" style={{ paddingInline: 0 }}>
          <Link className="case-back" href="/#work">
            ← Seçili işlere dön
          </Link>

          <div className="section-index" style={{ marginBottom: 22 }}>
            <b>01</b>
            <span>Müşteri projesi / 2025 — 2026</span>
          </div>

          <h1 className="case-title" aria-label="KozaNOVA Gayrimenkul">
            KozaNOVA
            <br />
            <em>Gayrimenkul.</em>
          </h1>

          <div className="case-meta">
            <span>Rol: Tasarım + Front-end</span>
            <span>Kapsam: Kurumsal site</span>
            <span>Konum: Kocaeli</span>
            <span>Durum: Canlı</span>
          </div>

          <div className="case-hero-grid">
            <p>
              Kocaeli merkezli bir gayrimenkul firması için sıfırdan
              tasarladığım ve geliştirdiğim kurumsal web sitesi. İlan vitrini,
              hizmetler, ekip, blog ve iletişim tek bir tutarlı deneyimde
              buluşuyor.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {project.live && (
                <a
                  className="button button--solid"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Canlı siteyi gör <ArrowUpRight />
                </a>
              )}
              <Link className="button" href="/#contact">
                Benzer bir iş konuşalım
              </Link>
            </div>
          </div>
        </div>
      </header>

      <figure className="case-cover">
        <img
          src={asset("/images/kozanova/kozanova-desktop.webp")}
          alt="KozaNOVA Gayrimenkul ana sayfası"
          width={1440}
          height={1000}
        />
      </figure>

      <div className="case-body container" style={{ paddingInline: 0 }}>
        <aside className="case-aside">
          <h2>Künye</h2>
          <ul>
            <li>
              <strong>Rol</strong>
              <br />
              Tasarım + front-end
            </li>
            <li>
              <strong>Yıl</strong>
              <br />
              2025 — 2026
            </li>
            <li>
              <strong>Tip</strong>
              <br />
              Müşteri projesi
            </li>
            <li>
              <strong>Stack</strong>
              <br />
              {project.stack.join(" · ")}
            </li>
            <li>
              <strong>Canlı</strong>
              <br />
              <a
                className="arrow-link"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: 6 }}
              >
                Siteyi aç <ArrowUpRight />
              </a>
            </li>
          </ul>
        </aside>

        <div className="case-content">
          <h2>Brief</h2>
          <p>
            KozaNOVA, Kocaeli&apos;de faaliyet gösteren bir gayrimenkul
            firması. Markanın dijitalde de güven veren, düzenli ve kolay
            gezilebilen bir vitrine ihtiyacı vardı. Amaç yalnızca güzel bir ana
            sayfa değil; ilanları, hizmetleri ve ekibi aynı çatı altında
            toplayan çalışan bir site kurmaktı.
          </p>

          <h2>Yaklaşım</h2>
          <p>
            Önce içeriği ve gezinme akışını netleştirdim. Ziyaretçinin ilk
            ekranda ne aradığını, ilanlara nasıl ulaşacağını ve iletişime nasıl
            geçeceğini düşünerek bölümleri kurguladım. Tasarımda markanın
            kurumsal tonunu korurken sıcak bir görsel dil kullandım.
          </p>
          <ul>
            <li>Sahibinden ilanlarını çeken dinamik vitrin ve tamamlanan proje kartları.</li>
            <li>TR/EN dil desteği ve tercihin localStorage ile hatırlanması.</li>
            <li>Hizmetler, ekip, blog ve iletişim bölümleri.</li>
            <li>Mobil öncelikli responsive yerleşim ve dokunma hedefleri.</li>
            <li>WebP + srcset, preload ve hafif JavaScript ile hız odaklı teslim.</li>
            <li>Temel SEO: başlıklar, meta açıklamalar, sitemap ve robots.</li>
          </ul>

          <h2>Sonuç</h2>
          <p>
            Site şu an canlıda ve firma tarafından kullanılıyor. Proje; bir
            müşteriyle çalışma, içerik kurgusu, tasarım kararlarını savunma ve
            teslim sürecini uçtan uca deneyimlememi sağladı. En önemlisi:
            &ldquo;bitti&rdquo; demeden önce gerçekten çalıştığını görmek.
          </p>

          <div className="case-gallery">
            <figure className="case-gallery-wide">
              <img
                src={asset("/images/kozanova/kozanova-properties.webp")}
                alt="KozaNOVA tamamlanan projeler bölümü"
                width={1440}
                height={1409}
                loading="lazy"
              />
              <figcaption>Masaüstü / tamamlanan projeler</figcaption>
            </figure>
            <figure className="case-gallery-phone">
              <img
                src={asset("/images/kozanova/kozanova-mobile.webp")}
                alt="KozaNOVA mobil ana sayfa görünümü"
                width={390}
                height={844}
                loading="lazy"
              />
              <figcaption>Mobil / ana sayfa</figcaption>
            </figure>
          </div>

          <h2>Öğrendiklerim</h2>
          <ul>
            <li>Bir müşteri projesinde kapsamı netleştirmek, kod yazmaktan önce geliyor.</li>
            <li>Dil desteği ve içerik yapısı baştan doğru kurulmazsa sonradan pahalıya patlıyor.</li>
            <li>Performans ve SEO, teslimden sonra eklenen süsler değil; tasarımın parçası.</li>
            <li>İyi bir teslim, iyi bir iletişimle başlıyor.</li>
          </ul>

          <div style={{ marginTop: 42, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a
              className="button button--solid"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              GitHub profilim
            </a>
            <a
              className="button"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Canlı siteyi aç <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <Link className="case-next" href="/#work">
        <span>Sıradaki</span>
        <strong>Diğer işlere dön</strong>
        <ArrowUpRight />
      </Link>
    </article>
  );
}
