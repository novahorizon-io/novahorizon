"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lines = [
  "We equip blockchain",
  "innovators with",
  "guidance, connections,",
  "and tools to scale",
];

export function SubtitleSection() {
  const ref = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current || !ref.current) return;

    const chars = headingRef.current.querySelectorAll(".about-char");
    const totalChars = chars.length;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          end: "center center",
          scrub: true,
        },
      });

      chars.forEach((char, i) => {
        tl.to(
          char,
          {
            color: "rgba(255,255,255,1)",
            duration: 0.1,
            ease: "none",
          },
          i / totalChars
        );
      });

      gsap.fromTo(
        ".subtitle-body",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 50%",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="flex flex-col justify-center px-6 lg:px-10 py-20 lg:py-28">
      <div className="max-w-[90rem] mx-auto w-full">
        <h2
          ref={headingRef}
          className="font-display mb-8"
          style={{ fontSize: "clamp(2rem, 5.5vw, 5rem)" }}
        >
          {lines.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.split("").map((char, i) => (
                <span
                  key={i}
                  className="about-char inline-block"
                  style={{ color: "rgba(255,255,255,0.12)" }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className="subtitle-body text-[0.875rem] text-white/40 max-w-xs leading-relaxed">
          We collaborate with top Web3 players, providing startups with the
          resources and expertise they need to grow at every stage
        </p>
      </div>
    </section>
  );
}
