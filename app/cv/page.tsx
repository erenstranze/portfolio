import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { asset, projects, site, skills } from "@/lib/site";
import { ArrowUpRight, DownloadIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Eren Uçan — Junior Front-End Developer CV. Eskişehir, Anadolu Üniversitesi Front End, KozaNOVA Gayrimenkul.",
  alternates: {
    canonical: `${site.url}cv/`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const groups = ["Arayüz", "Tasarım", "Altyapı"] as const;

export default function CvPage() {
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link className="arrow-link" href="/">
          ← Portfolyoya dön
        </Link>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <a className="button" href={asset(site.cv)} download>
            <DownloadIcon />
            PDF indir
          </a>
          <PrintButton />
        </div>
      </div>

      <article className="cv-document">
        <header className="cv-header">
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span className="id-avatar" style={{ width: 72, height: 72 }}>
              <img
                src={asset("/images/eren-ucan-avatar.webp")}
                alt=""
                width={144}
                height={144}
              />
            </span>
            <div>
              <h1 className="cv-name">Eren Uçan</h1>
              <p className="cv-role">Junior Front-End Developer</p>
            </div>
          </div>

          <div className="cv-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              github.com/{site.githubHandle}
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/eren-uçan-1b291439a
            </a>
            <span>{site.location}</span>
          </div>
        </header>

        <section className="cv-section">
          <h2 className="cv-section-title">Profil</h2>
          <p className="cv-lead">
            Eskişehir merkezli junior front-end developer. Anadolu Üniversitesi
            Front End öğrencisi. HTML, CSS ve JavaScript temellerinin üzerine
            React, Next.js, TypeScript ve Tailwind CSS ile üretiyorum. Bir
            müşteri projesini tasarımdan canlıya taşıdım; erişilebilir,
            responsive ve performans odaklı arayüzler kurmayı seviyorum.
          </p>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title">Deneyim & Projeler</h2>
          {projects.map((project) => (
            <div className="cv-entry" key={project.slug}>
              <div className="cv-entry-head">
                <h3 className="cv-entry-title">{project.title}</h3>
                <span className="cv-entry-meta">
                  {project.type} · {project.year}
                </span>
              </div>
              <p>{project.summary}</p>
              <p style={{ marginTop: 4 }}>
                <strong>Stack:</strong> {project.stack.join(" · ")}
              </p>
              {project.live && (
                <p>
                  <a
                    className="arrow-link"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginTop: 4 }}
                  >
                    Canlı site <ArrowUpRight />
                  </a>
                </p>
              )}
            </div>
          ))}
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title">Eğitim</h2>
          <div className="cv-entry">
            <div className="cv-entry-head">
              <h3 className="cv-entry-title">Anadolu Üniversitesi</h3>
              <span className="cv-entry-meta">Front End</span>
            </div>
            <p>
              Front-end geliştirme odaklı program. HTML, CSS, JavaScript,
              responsive tasarım, erişilebilirlik ve web performansı.
            </p>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title">Yetenekler</h2>
          <div className="cv-skills">
            {groups.map((group) => (
              <div className="cv-skill-group" key={group}>
                <h4>{group}</h4>
                <p>
                  {skills
                    .filter((skill) => skill.group === group)
                    .map((skill) => skill.name)
                    .join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title">Diller & Durum</h2>
          <div className="cv-skills">
            <div className="cv-skill-group">
              <h4>Türkçe</h4>
              <p>Ana dil</p>
            </div>
            <div className="cv-skill-group">
              <h4>İngilizce</h4>
              <p>B1 — teknik dokümantasyon okuma ve yazma</p>
            </div>
            <div className="cv-skill-group">
              <h4>Müsaitlik</h4>
              <p>Staj / junior front-end pozisyonları</p>
            </div>
            <div className="cv-skill-group">
              <h4>Konum</h4>
              <p>{site.location}</p>
            </div>
          </div>
        </section>

        <footer className="cv-foot">
          <span>erenucan26@gmail.com</span>
          <span>github.com/{site.githubHandle}</span>
          <span>2026</span>
        </footer>
      </article>
    </main>
  );
}
