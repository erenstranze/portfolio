"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { skills } from "@/lib/site";

export function SkillsExplorer() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const skill = skills[active];

  return (
    <>
      <div className="skill-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={skill.name}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="skill-panel-top">
              <span className="skill-panel-name">{skill.name}</span>
              <span className="skill-panel-proof">{skill.proof}</span>
            </div>
            <p className="skill-panel-note">{skill.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="skill-list">
        {skills.map((item, index) => (
          <button
            key={item.name}
            className="skill-row"
            type="button"
            data-active={active === index}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <span className="skill-no">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="skill-name">{item.name}</span>
            <span className="skill-group">{item.group}</span>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
