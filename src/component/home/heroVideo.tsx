"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "mobile" | "tablet" | "desktop";

const sources: Record<Variant, { src: string; poster: string }> = {
  mobile: {
    src: "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411265/zhirmitech-hero-mobile-720x1280_xvfbia.mp4",
    poster:
      "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411265/zhirmitech-hero-mobile-720x1280_xvfbia.jpg",
  },
  tablet: {
    src: "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411231/zhirmitech-hero-1280x720_ambfka.mp4",
    poster:
      "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411231/zhirmitech-hero-1280x720_ambfka.jpg",
  },
  desktop: {
    src: "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411263/zhirmitech-hero-1920x1080_zvme5d.mp4",
    poster:
      "https://res.cloudinary.com/dmgf16qzz/video/upload/v1797411263/zhirmitech-hero-1920x1080_zvme5d.jpg",
  },
};

function resolveVariant(width: number): Variant {
  if (width < 768) return "mobile";
  if (width < 1440) return "tablet";
  return "desktop";
}

export default function HeroVideo() {
  const [variant, setVariant] = useState<Variant | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const update = () => setVariant(resolveVariant(window.innerWidth));

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!variant) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    videoRef.current?.play().catch(() => {});
  }, [variant]);

  const source = variant ? sources[variant] : null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden bg-brand"
    >
      {source && (
        <video
          key={variant}
          ref={videoRef}
          className="h-full w-full scale-105 object-cover opacity-70 brightness-75 blur-[2px] motion-reduce:hidden"
          poster={source.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={source.src} type="video/mp4" />
        </video>
      )}

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8, 20, 40, 0.75), rgba(8, 20, 40, 0.9))",
        }}
      />
    </div>
  );
}
