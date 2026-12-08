import { GridLab } from "./GridLab";
import { TypeLab } from "./TypeLab";

export function Lab() {
  return (
    <section className="section lab-section" id="lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-index">
            <b>04</b>
            <span>Lab</span>
          </div>
          <span className="mono muted">Küçük denemeler</span>
        </div>

        <div className="work-intro">
          <h2 className="section-title reveal" id="lab-title">
            Bazen sadece
            <br />
            <em>denemek</em> için.
          </h2>
          <p className="reveal">
            Buradaki parçalar bir iş değil; kodla oynamanın, tipografiyle ve
            etkileşimle düşünmenin küçük örnekleri. Dokun, değiştir, boz.
          </p>
        </div>

        <div className="lab-grid" style={{ marginTop: "clamp(44px, 6vw, 82px)" }}>
          <TypeLab />
          <GridLab />
        </div>
      </div>
    </section>
  );
}
