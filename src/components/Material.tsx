import { ScrollReveal } from "./ScrollReveal";

const points = [
  {
    n: "01",
    title: "Cosmic origin",
    desc: "The lattice only forms in the slow cooling of an iron-nickel meteorite drifting through deep space.",
  },
  {
    n: "02",
    title: "Surgical craft",
    desc: "Cut and finished to surgical-grade tolerances, then set behind anti-reflective sapphire.",
  },
  {
    n: "03",
    title: "Built to outlast",
    desc: "316L stainless steel and a serviceable Miyota movement — a watch made to be handed down.",
  },
];

export function Material() {
  return (
    <ScrollReveal
      id="material"
      style={{
        padding: "var(--sec-pad-y) 48px",
        background: "var(--bg-deep)",
        position: "relative",
      }}
    >
      {/* Gradient bleed from Hero bottom */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to bottom, var(--graphite-deep), transparent)", pointerEvents: "none" }} />
      <div style={{ maxWidth: "980px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-label)",
            fontSize: "12px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          The material
        </div>

        <blockquote
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            fontSize: "var(--h-quote)",
            lineHeight: 1.12,
            color: "var(--light)",
            margin: "20px 0 0",
            letterSpacing: "-0.01em",
            maxWidth: "16ch",
            padding: 0,
            border: "none",
          }}
        >
          Forged over millions of years. Finished to outlast us. Worn today.
        </blockquote>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "40px",
            marginTop: "60px",
          }}
        >
          {points.map((pt) => (
            <div key={pt.n}>
              <div
                style={{
                  fontFamily: "var(--font-label)",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  color: "var(--silver-dim)",
                }}
              >
                {pt.n}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "var(--light)",
                  marginTop: "14px",
                }}
              >
                {pt.title}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "var(--ink-3)",
                  marginTop: "10px",
                }}
              >
                {pt.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}
