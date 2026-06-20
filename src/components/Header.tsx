"use client";

import Image from "next/image";
import { Menu } from "lucide-react";

const navLinks = [
  { label: "The Material", href: "#material" },
  { label: "Story",        href: "#story" },
  { label: "Specs",        href: "#specs" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Header() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">

      {/* Left — logo + wordmark */}
      <div className="flex items-center gap-3">
        <Image
          src="/soltere-logo-white.png"
          alt="Soltere"
          width={80}
          height={20}
          style={{ height: "20px", width: "auto" }}
          priority
        />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "24px",
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          Soltere
        </span>
      </div>

      {/* Center — glassmorphism pill (desktop only) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 rounded-full px-2 py-2"
        style={{
          background: "rgba(255,255,255,0.18)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.28)",
        }}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.href}
            onClick={() => scrollTo(link.href.slice(1))}
            className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:text-white"
            style={{
              background: i === 0 ? "rgba(255,255,255,0.20)" : "transparent",
              color: i === 0 ? "#ffffff" : "rgba(255,255,255,0.78)",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              if (i !== 0) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)";
            }}
            onMouseLeave={(e) => {
              if (i !== 0) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Right — desktop Reserve + mobile hamburger */}
      <div className="flex items-center gap-3">
        <button
          className="hidden md:block rounded-full font-semibold text-sm px-6 py-2.5 transition-colors hover:bg-[#ECEDEF]"
          style={{
            background: "#ffffff",
            color: "var(--graphite)",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-body)",
          }}
          onClick={() => scrollTo("reserve")}
        >
          Reserve
        </button>

        <button
          className="md:hidden text-white"
          aria-label="Open menu"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <Menu size={24} color="#ffffff" />
        </button>
      </div>
    </nav>
  );
}
