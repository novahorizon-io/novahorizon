"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SplitLine({ text, delay }: { text: string; delay: number }) {
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    const chars = lineRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 0.6,
        stagger: 0.025,
        ease: "power3.out",
        delay,
      }
    );
  }, [delay]);

  return (
    <span ref={lineRef} className="block overflow-hidden pb-[0.05em]">
      {text.split("").map((char, i) => (
        <span key={i} className="char inline-block" style={{ willChange: "transform" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade out hero text on scroll
      gsap.to(titleRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "30% top",
          end: "50% top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <h1
        ref={titleRef}
        className="font-display text-center px-4 z-10"
        style={{ fontSize: "clamp(2.5rem, 8.5vw, 8rem)" }}
      >
        <SplitLine text="Guiding Web3" delay={0.3} />
        <SplitLine text="Projects to New" delay={0.45} />
        <SplitLine text="Horizons" delay={0.6} />
      </h1>

      {/* Scroll indicator — subtle animated line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-[1px] h-12 bg-white/10 rounded-full overflow-hidden">
          <div
            className="w-full bg-white/40 rounded-full"
            style={{
              height: "40%",
              animation: "scrollPulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
