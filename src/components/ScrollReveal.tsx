"use client";

import { useEffect, useRef } from "react";

export function ScrollReveal({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(26px)";
    el.style.transition = `opacity 700ms var(--ease-out), transform 700ms var(--ease-out)`;

    const reveal = () => {
      el.style.opacity = "1";
      el.style.transform = "none";
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) reveal(); },
      { threshold: 0.12 }
    );
    io.observe(el);

    const safety = setTimeout(reveal, 1600);
    return () => { io.disconnect(); clearTimeout(safety); };
  }, []);

  return (
    <div ref={ref} style={style} {...props}>
      {children}
    </div>
  );
}
