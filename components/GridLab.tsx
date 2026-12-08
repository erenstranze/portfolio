"use client";

import { useEffect, useRef } from "react";

const COLUMNS = 14;
const ROWS = 12;

export function GridLab() {
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!stage || !grid) return;

    const dots = Array.from(
      grid.querySelectorAll<HTMLSpanElement>(".dot"),
    );
    if (!dots.length) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let centers: Array<{ x: number; y: number }> = [];
    let frame = 0;
    let pointer = { x: 0, y: 0, active: false };

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      centers = dots.map((dot) => {
        const rect = dot.getBoundingClientRect();
        return {
          x: rect.left - stageRect.left + rect.width / 2,
          y: rect.top - stageRect.top + rect.height / 2,
        };
      });
    };

    const reset = () => {
      dots.forEach((dot) => {
        dot.style.transform = "";
        dot.style.background = "";
      });
    };

    const render = () => {
      frame = 0;
      if (!pointer.active) {
        reset();
        return;
      }
      const radius = 105;
      dots.forEach((dot, index) => {
        const center = centers[index];
        if (!center) return;
        const dx = pointer.x - center.x;
        const dy = pointer.y - center.y;
        const distance = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - distance / radius);
        const scale = 1 + force * 2.4;
        dot.style.transform = `translate(${dx * force * 0.22}px, ${dy * force * 0.22}px) scale(${scale})`;
        dot.style.background = `color-mix(in srgb, var(--acid) ${Math.round(force * 92)}%, color-mix(in srgb, var(--cream) 38%, transparent))`;
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onPointerLeave = () => {
      pointer = { ...pointer, active: false };
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    measure();
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", measure);

    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="lab-card lab-card--dark reveal">
      <div className="lab-card-head">
        <span>02 / Grid lab</span>
        <span>İmlece tepki</span>
      </div>
      <div className="grid-stage" ref={stageRef}>
        <div
          className="dot-grid"
          ref={gridRef}
          aria-hidden="true"
          style={{
            gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {Array.from({ length: COLUMNS * ROWS }).map((_, index) => (
            <span className="dot" key={index} />
          ))}
        </div>
        <span className="grid-caption">İmleci gezdir / noktalar uyansın</span>
      </div>
      <p className="lab-note">
        Küçük bir etkileşim, sayfayı hatırlanır kılar. Yeter ki amaçsız
        olmasın.
      </p>
    </article>
  );
}
