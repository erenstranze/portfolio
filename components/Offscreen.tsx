import { Marquee } from "./Marquee";

const offscreenItems = [
  {
    title: "Hareket",
    text: "Fitness ve düzenli antrenman, iş disiplinini ayakta tutan sessiz bir pratik. Tekrar etmek, gelişmenin en dürüst hâli.",
  },
  {
    title: "Merak",
    text: "Sanat, tasarım ve yeni araçlar. Bir çizgi, bir ritim ya da yeni bir fikir; ekrana başka türlü bakmayı öğretiyor.",
  },
  {
    title: "İnsanlar",
    text: "Sohbet etmek, dinlemek ve birlikte öğrenmek. İyi işler çoğu zaman tek başına değil, doğru sorularla çıkıyor.",
  },
];

export function Offscreen() {
  return (
    <section className="offscreen" id="offscreen" aria-labelledby="offscreen-title">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-index">
            <b>05</b>
            <span>Ekran dışı</span>
          </div>
          <span className="mono" style={{ color: "rgba(248,244,233,.55)" }}>
            Hayatın geri kalanı
          </span>
        </div>

        <h2 className="offscreen-title reveal" id="offscreen-title">
          Ekran dışında
          <br />
          <em>da</em> varım.
        </h2>

        <div className="offscreen-grid">
          {offscreenItems.map((item, index) => (
            <div
              className="offscreen-item reveal"
              key={item.title}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="offscreen-marquee">
          <Marquee
            items={[
              "DİSİPLİN",
              "MERAK",
              "TEKRAR",
              "DENGE",
              "ÖĞRENME",
              "İNŞA ETME",
            ]}
            ariaLabel="Ekran dışı değerler"
          />
        </div>
      </div>
    </section>
  );
}
