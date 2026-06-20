import Image from "next/image";

const footerCols = [
  { head: "Watch", items: ["Soltere Visto", "The material", "Specifications", "Straps"] },
  { head: "Company", items: ["Story", "Mission", "Press", "Contact"] },
  { head: "Support", items: ["Warranty", "Servicing", "Shipping", "Returns"] },
];

export function Footer() {
  return (
    <footer
      style={{
        padding: "64px 48px 40px",
        background: "var(--bg-deep)",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to bottom, var(--graphite), transparent)", pointerEvents: "none", zIndex: 0 }} />
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: "40px",
        }}
      >
        <div>
          <Image
            src="/soltere-logo-white.png"
            alt="Soltere"
            width={104}
            height={26}
            style={{ height: "26px", width: "auto" }}
          />
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "20px",
              color: "var(--ink-3)",
              margin: "16px 0 0",
            }}
          >
            Dream beyond the stars.
          </p>
        </div>

        {footerCols.map((col) => (
          <div key={col.head}>
            <div
              style={{
                fontFamily: "var(--font-label)",
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
              }}
            >
              {col.head}
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "16px 0 0",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {col.items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="sol-footer-link"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--ink-2)",
                      textDecoration: "none",
                      transition: "color var(--dur-fast) var(--ease-standard)",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: "1100px",
          margin: "48px auto 0",
          paddingTop: "22px",
          borderTop: "1px solid var(--border-hairline)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-label)",
            fontSize: "10px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
          }}
        >
          © 2026 Soltere · 2018—2026
        </span>
        <span
          style={{
            fontFamily: "var(--font-label)",
            fontSize: "10px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
          }}
        >
          Not here to compete — here to elevate
        </span>
      </div>
    </footer>
  );
}
