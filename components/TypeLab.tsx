"use client";

import { useState } from "react";

const faces = [
  { id: "serif", label: "Serif" },
  { id: "sans", label: "Sans" },
  { id: "mono", label: "Mono" },
] as const;

type Face = (typeof faces)[number]["id"];

export function TypeLab() {
  const [face, setFace] = useState<Face>("serif");
  const [weight, setWeight] = useState(500);

  return (
    <article className="lab-card reveal">
      <div className="lab-card-head">
        <span>01 / Type lab</span>
        <span>Değişken tipografi</span>
      </div>
      <div className="type-stage">
        <p
          className="type-word"
          data-face={face}
          style={{ fontWeight: weight }}
        >
          UÇAN<span style={{ color: "var(--oxblood)" }}>.</span>
        </p>
        <div className="type-controls" role="group" aria-label="Yazı tipi seçimi">
          {faces.map((item) => (
            <button
              key={item.id}
              className="type-chip"
              type="button"
              data-active={face === item.id}
              aria-pressed={face === item.id}
              onClick={() => setFace(item.id)}
            >
              {item.label}
            </button>
          ))}
          <label className="type-slider">
            <span>Kalınlık</span>
            <input
              type="range"
              min="300"
              max="800"
              step="50"
              value={weight}
              onChange={(event) => setWeight(Number(event.target.value))}
              aria-label="Yazı kalınlığı"
            />
          </label>
        </div>
      </div>
      <p className="lab-note">
        Tipografi bir arayüzün sesidir. Aynı kelime, farklı bir karaktere
        bürünebilir.
      </p>
    </article>
  );
}
