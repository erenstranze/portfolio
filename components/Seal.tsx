export function Seal({ className }: { className?: string }) {
  return (
    <div className={`seal ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" role="presentation">
        <defs>
          <path
            id="seal-circle"
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <circle
          cx="50"
          cy="50"
          r="49"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.5"
        />
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="1 4"
          opacity="0.65"
        />
        <text>
          <textPath href="#seal-circle" startOffset="0">
            MÜSAİT · ESKİŞEHİR · 2026 · JUNIOR FRONT-END ·
          </textPath>
        </text>
        <text
          x="50"
          y="48"
          textAnchor="middle"
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: "16px",
            letterSpacing: "-0.08em",
          }}
        >
          EU
        </text>
        <text
          x="50"
          y="58"
          textAnchor="middle"
          style={{ fontSize: "4.4px", letterSpacing: "0.14em" }}
        >
          OPEN TO WORK
        </text>
      </svg>
    </div>
  );
}
