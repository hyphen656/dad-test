import { ScrollReveal } from "./ScrollReveal";
import { Badge } from "./ui/Badge";
import { SpecRow } from "./ui/SpecRow";

const specs = [
  { label: "Case", value: "42mm · 316L stainless steel" },
  { label: "Crystal", value: "Sapphire, anti-reflective coating" },
  { label: "Dial", value: "Meteorite Widmanstätten pattern" },
  { label: "Movement", value: "Miyota OS20 quartz chronograph · 21 jewels" },
  { label: "Water resistance", value: "3 ATM" },
  { label: "Battery", value: "Multi-year · serviceable anywhere" },
  { label: "Strap", value: "Steel bracelet · leather add-on" },
];

const boxItems = [
  "Steel bracelet",
  "Presentation box",
  "2-yr warranty",
  "Sizing tool",
  "Microfiber cloth",
  "Certificate",
];

export function Specs() {
  return (
    <ScrollReveal
      id="specs"
      style={{
        padding: "var(--sec-pad-y) 48px",
        background: "var(--bg-deep)",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to bottom, var(--graphite), transparent)", pointerEvents: "none" }} />
      <div
        style={{
          maxWidth: "1040px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          position: "relative",
          zIndex: 1,
          gap: "56px",
          alignItems: "start",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "12px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Technical
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "var(--h-spec)",
              lineHeight: 1.06,
              color: "var(--light)",
              margin: "16px 0 18px",
            }}
          >
            Every claim, grounded by a spec.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "var(--ink-2)",
              margin: 0,
              maxWidth: "380px",
            }}
          >
            No hype stacks. The romance is real because the engineering is. In the box:
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "22px",
            }}
          >
            {boxItems.map((b) => (
              <Badge key={b}>{b}</Badge>
            ))}
          </div>
        </div>

        {/* Spec card */}
        <div
          style={{
            background: "var(--surface-card)",
            border: "1px solid var(--border-hairline)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--space-6)",
          }}
        >
          {specs.map((s) => (
            <SpecRow key={s.label} label={s.label} value={s.value} />
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}
