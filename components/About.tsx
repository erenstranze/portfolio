import { timeline } from "@/lib/site";

export function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <h2 className="about-quote reveal" id="about-title">
              İyi arayüz,
              <br />
              fark edilmeden
              <br />
              <em>çalışandır.</em>
            </h2>
          </div>

          <div className="about-body reveal">
            <p>
              Ben <strong>Eren Uçan</strong>. Eskişehir&apos;de yaşıyorum ve
              Anadolu Üniversitesi Front End programında okuyorum. HTML, CSS ve
              JavaScript ile başladım; şimdi React, Next.js, TypeScript ve
              Tailwind CSS ile üretiyorum.
            </p>
            <p>
              Bir müşteri için <strong>KozaNOVA Gayrimenkul</strong>&apos;ün
              sitesini sıfırdan tasarladım ve geliştirdim. TR/EN dil sistemi,
              ilan vitrini, blog ve iletişim bölümleriyle site şu an canlıda.
              Öğrenmeyi, denemeyi ve işi teslim etmeyi seviyorum.
            </p>
            <p>
              Şu an staj ve junior front-end pozisyonları için müsaitim.
              Birlikte iyi bir şey inşa edebiliriz.
            </p>
          </div>
        </div>

        <div className="timeline">
          {timeline.map((item, index) => (
            <div
              className="timeline-item reveal"
              key={`${item.year}-${item.title}`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span className="timeline-year">{item.year}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
