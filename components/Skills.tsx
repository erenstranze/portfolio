import { SkillsExplorer } from "./SkillsExplorer";

export function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-index">
            <b>03</b>
            <span>Araç seti</span>
          </div>
          <span className="mono muted">Kullandıklarım / öğrendiklerim</span>
        </div>

        <div className="skills-layout">
          <div className="skills-intro reveal">
            <h2 className="section-title" id="skills-title">
              Kullandığım
              <br />
              <em>araçlar.</em>
            </h2>
            <p>
              Yüzde barları yok. Sadece gerçekten kullandığım, bir işin içinde
              karar verdiğim araçlar var. Bir satıra dokun; nerede kullandığımı
              gör.
            </p>
            <div className="skills-note">
              <span className="tag">Üretimde</span>
              <span className="tag">Öğrenmeye devam</span>
              <span className="tag">İngilizce B1</span>
            </div>
          </div>

          <div className="reveal">
            <SkillsExplorer />
          </div>
        </div>
      </div>
    </section>
  );
}
