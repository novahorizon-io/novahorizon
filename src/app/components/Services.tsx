"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Strategic\nAdvisory",
    description:
      "From business model validation to tokenomics and capital raise, we guide you through every stage with a structured, execution-ready approach backed by our VC and angel network",
    image: "/images/strategic-advisory.webp",
    bg: "linear-gradient(180deg, #2a1500 0%, #c47a20 50%, #e8a44c 100%)",
  },
  {
    title: "Go-to-\nMarket",
    description:
      "We design custom launch strategies and leverage launchpad partners to ensure a strong market entry and sustainable growth from day one",
    image: "/images/go-to-market.webp",
    bg: "linear-gradient(180deg, #001520 0%, #1a6e99 50%, #5cb3d9 100%)",
  },
  {
    title: "Private\nFundraising",
    description:
      "Strategic support for private token rounds — from preparing materials and pitch to connecting with top-tier VCs and launchpads",
    image: "/images/private-fundraising.webp",
    bg: "linear-gradient(180deg, #0a0020 0%, #4a2d7a 50%, #8b6cb5 100%)",
  },
  {
    title: "KOL/\nMarketing",
    description:
      "We connect you with the right KOLs and craft marketing strategies that build awareness and drive engagement through content that resonates",
    image: "/images/kol-marketing.avif",
    bg: "linear-gradient(180deg, #1a0010 0%, #8a2050 50%, #d4628a 100%)",
  },
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const onUpdate = useCallback((self: ScrollTrigger) => {
    const p = self.progress;
    const total = services.length;
    const idx = Math.min(Math.floor(p * total), total - 1);
    const slideProgress = (p * total - idx) * 100;
    setActive(idx);
    setProgress(slideProgress);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: `+=${services.length * 100}%`,
        pin: true,
        scrub: 0.3,
        onUpdate,
      });
    }, container);

    return () => ctx.revert();
  }, [onUpdate]);

  const current = services[active];

  return (
    <div
      id="services"
      ref={containerRef}
      className="h-screen w-full relative overflow-hidden"
      style={{ background: current.bg, transition: "background 0.6s ease" }}
    >
      {/* Content — crossfade between slides */}
      <div className="absolute inset-0 z-10">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="absolute inset-0 flex items-center px-6 lg:px-10 transition-opacity duration-500"
            style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
          >
            <div className="max-w-[50%]">
              <h2
                className="font-display mb-6 whitespace-pre-line"
                style={{ fontSize: "clamp(2.5rem, 5.5vw, 5rem)" }}
              >
                {service.title}
              </h2>
              <p
                className="text-white/70 max-w-lg"
                style={{
                  fontSize: "clamp(1rem, 1.85vw, 1.667rem)",
                  lineHeight: "1",
                  letterSpacing: "-0.01em",
                  fontWeight: 500,
                }}
              >
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Service image on the right */}
      <div className="absolute right-0 top-0 bottom-0 w-[55%] flex items-center justify-center">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
            style={{ opacity: i === active ? 1 : 0 }}
          >
            <Image
              src={service.image}
              alt={service.title.replace("\n", " ")}
              width={600}
              height={500}
              className="w-[85%] h-auto object-contain"
            />
          </div>
        ))}
      </div>

      {/* Progress bars at bottom */}
      <div className="absolute bottom-8 left-6 lg:left-10 flex gap-3 z-10">
        {services.map((_, i) => (
          <div key={i} className="w-24 h-[3px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-[width] duration-100 ease-linear"
              style={{
                width: i < active ? "100%" : i === active ? `${progress}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
