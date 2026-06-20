"use client";

import { useEffect, useRef, useState } from "react";
import { RevealLayer } from "./RevealLayer";

const BG_IMAGE_1 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85";

const BG_IMAGE_2 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 0;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Hero() {
  const mouseRef = useRef({ x: -999, y: -999 });
  const smoothRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1;
      setCursorPos({ x: smoothRef.current.x, y: smoothRef.current.y });
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden bg-black"
      style={{ height: "100dvh" }}
    >
      {/* Layer 1 — base image, Ken Burns zoom-out */}
      <div
        className="hero-zoom absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE_1})`, zIndex: 10 }}
      />

      {/* Layer 2 — cursor-reveal image */}
      <RevealLayer
        image={BG_IMAGE_2}
        cursorX={cursorPos.x}
        cursorY={cursorPos.y}
      />

      {/* Layer 3 — heading, top-center */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none"
        style={{ top: "14%", zIndex: 50 }}
      >
        <h1
          className="text-white"
          style={{ lineHeight: 0.95, margin: 0 }}
        >
          <span
            className="hero-anim hero-reveal block text-5xl sm:text-7xl md:text-8xl"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 400,
              letterSpacing: "-0.05em",
              animationDelay: "0.25s",
            }}
          >
            A piece of
          </span>
          <span
            className="hero-anim hero-reveal block text-5xl sm:text-7xl md:text-8xl -mt-1"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              letterSpacing: "-0.08em",
              animationDelay: "0.42s",
            }}
          >
            space, worn today.
          </span>
        </h1>
      </div>

      {/* Layer 4 — bottom-left copy */}
      <div
        className="hero-anim hero-fade hidden sm:block absolute bottom-14 left-10 md:left-14 pointer-events-none"
        style={{ zIndex: 50, maxWidth: "260px", animationDelay: "0.7s" }}
      >
        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", margin: 0 }}>
          The Widmanstätten lattice — a crystalline structure that forms only as a
          meteorite cools over millions of years in deep space.
        </p>
      </div>

      {/* Bottom gradient — smooth bleed into Material section */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "220px",
          background: "linear-gradient(to bottom, transparent, var(--graphite-deep))",
          zIndex: 45,
        }}
      />

      {/* Layer 5 — bottom-right copy + CTA */}
      <div
        className="hero-anim hero-fade absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 flex flex-col items-start gap-4 sm:gap-5"
        style={{ zIndex: 50, maxWidth: "260px", animationDelay: "0.85s" }}
      >
        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", margin: 0 }}>
          Every dial is a geometric fingerprint that cannot be reproduced on Earth.
          Eight years from idea to object — crafted to be worn, and handed down.
        </p>
        <button
          className="transition-all hover:scale-[1.03] active:scale-95"
          onClick={() => scrollTo("reserve")}
          style={{
            background: "var(--ember)",
            color: "var(--text-on-ember)",
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "var(--font-body)",
            padding: "12px 28px",
            borderRadius: "var(--radius-pill)",
            border: "none",
            cursor: "pointer",
            letterSpacing: "0.01em",
            boxShadow: "0 0 0 0 rgba(213,97,60,0)",
            transition:
              "background 140ms var(--ease-standard), transform 140ms var(--ease-standard), box-shadow 220ms var(--ease-standard)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--ember-deep)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              "0 8px 28px rgba(213,97,60,0.30)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--ember)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              "0 0 0 0 rgba(213,97,60,0)";
          }}
        >
          Reserve yours
        </button>
      </div>
    </section>
  );
}
