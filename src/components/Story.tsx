import { ScrollReveal } from "./ScrollReveal";

const milestones = [
  { year: "2018", title: "The idea", desc: "A fragment of meteorite, and a question: could the cosmos be worn?" },
  { year: "2020", title: "First lattice", desc: "Early dials cut from real iron-nickel meteorite, revealing the pattern." },
  { year: "2022", title: "Case & movement", desc: "42mm 316L case engineered around the Miyota OS20 chronograph." },
  { year: "2024", title: "Surgical finish", desc: "Tolerances dialed in; sapphire and anti-reflective coating locked." },
  { year: "2026", title: "Visto, worn", desc: "Eight years on, the first Soltere ships. A piece of space, worn today." },
];

export function Story() {
  return (
    <ScrollReveal
      id="story"
      style={{
        padding: "var(--sec-pad-y) 48px",
        background: "var(--graphite)",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to bottom, var(--graphite-deep), transparent)", pointerEvents: "none" }} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "620px" }}>
          <div
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "12px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            The story · 2018—2026
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "var(--h-story)",
              lineHeight: 1.06,
              color: "var(--light)",
              margin: "16px 0 14px",
            }}
          >
            Eight years from idea to object.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              lineHeight: 1.6,
              color: "var(--ink-2)",
              margin: 0,
              maxWidth: "480px",
            }}
          >
            Not here to compete — here to elevate. The Visto took eight years
            because cosmic material does not forgive shortcuts.
          </p>
        </div>

        <div style={{ position: "relative", marginTop: "72px" }}>
          {/* Timeline rule */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "5px",
              height: "1px",
              background: "var(--line)",
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "24px",
            }}
          >
            {milestones.map((m) => (
              <div key={m.year} style={{ position: "relative", paddingTop: "26px" }}>
                {/* Dot */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "11px",
                    height: "11px",
                    borderRadius: "50%",
                    background: "var(--graphite)",
                    border: "1px solid var(--silver-dim)",
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "30px",
                    color: "var(--light)",
                    lineHeight: 1,
                  }}
                >
                  {m.year}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-label)",
                    fontSize: "10px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--silver)",
                    marginTop: "12px",
                  }}
                >
                  {m.title}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    lineHeight: 1.55,
                    color: "var(--ink-3)",
                    marginTop: "8px",
                  }}
                >
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
