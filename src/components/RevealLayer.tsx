"use client";

const SPOTLIGHT_R = 260;

interface RevealLayerProps {
  image: string;
  cursorX: number;
  cursorY: number;
}

export function RevealLayer({ image, cursorX, cursorY }: RevealLayerProps) {
  const mask = [
    `radial-gradient(`,
    `circle ${SPOTLIGHT_R}px at ${cursorX}px ${cursorY}px,`,
    `black 0%,`,
    `black 40%,`,
    `rgba(0,0,0,0.75) 60%,`,
    `rgba(0,0,0,0.4) 75%,`,
    `rgba(0,0,0,0.12) 88%,`,
    `transparent 100%`,
    `)`,
  ].join(" ");

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        zIndex: 30,
        pointerEvents: "none",
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
