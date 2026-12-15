import Link from "next/link";
import { asset, projects, site } from "@/lib/site";
import { ArrowUpRight, GitHubIcon } from "./icons";

const [featured, ...rest] = projects;

export function Work() {
  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-intro">
          <h2 className="section-title reveal" id="work-title">
            Bazı şeyleri
            <br />
            <em>gerçekten</em> inşa ettim.
          </h2>
          <p className="reveal">
            Az ama cilalı. Her proje, gerçek bir ihtiyacı çözmek için var.
            Tasarımdan kodda son hâline kadar sürecin içindeyim.
          </p>
        </div>

        {featured && (
          <article className="featured-project reveal">
            <div className="project-visual">
              <div className="browser-frame">
                <div className="browser-bar" aria-hidden="true">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                </div>
                <img
                  src={asset(featured.image)}
                  alt={featured.imageAlt}
                  width={1440}
                  height={1000}
                  loading="eager"
                />
              </div>
            </div>

            <div className="project-copy">
              <p className="project-meta">
                {featured.subtitle} · <span className="nowrap">{featured.year}</span>
              </p>
              <h3 className="project-title">{featured.title}</h3>
              <p className="project-summary">{featured.summary}</p>
              <div className="project-tags" aria-label="Kullanılan teknolojiler">
                {featured.stack.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                {featured.live && (
                  <a
                    className="arrow-link"
                    href={featured.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Canlı siteyi gör <ArrowUpRight />
                  </a>
                )}
                <Link className="arrow-link" href={`/work/${featured.slug}`}>
                  Case study <ArrowUpRight />
                </Link>
              </div>
            </div>
          </article>
        )}

        <div className={`project-grid${rest.length === 1 ? " project-grid--single" : ""}`}>
          {rest.map((project) => (
            <article className="project-card reveal" key={project.slug}>
              <div className="project-card-visual">
                <img
                  src={asset(project.image)}
                  alt={project.imageAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                />
              </div>
              <div className="project-card-body">
                <p className="project-meta">
                  {project.subtitle} · <span className="nowrap">{project.year}</span>
                </p>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-text">{project.summary}</p>
                <div className="project-tags">
                  {project.stack.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-card-foot">
                  {project.live ? (
                    <a
                      className="arrow-link"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Canlı site <ArrowUpRight />
                    </a>
                  ) : (
                    <a
                      className="arrow-link"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon />
                      GitHub
                    </a>
                  )}
                  {project.slug !== "portfolio" && (
                    <Link className="arrow-link" href={`/work/${project.slug}`}>
                      Detay <ArrowUpRight />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal work-github">
          <a
            className="arrow-link"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            Tüm projeler GitHub&apos;da
          </a>
        </div>
      </div>
    </section>
  );
}
