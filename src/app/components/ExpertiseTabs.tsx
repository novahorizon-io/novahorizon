"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ExpertiseSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".expertise-label",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".expertise-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="expertise" ref={ref} className="flex flex-col justify-center px-6 lg:px-10 py-20 lg:py-28">
      <div className="max-w-[90rem] mx-auto w-full">
        <p className="expertise-label text-[0.8125rem] text-white/50 mb-12">
          our expertise
        </p>
        <h2
          className="expertise-title font-display"
          style={{ fontSize: "clamp(1.8rem, 4.5vw, 4rem)" }}
        >
          Comprehensive support
          <br />
          for blockchain projects
        </h2>
      </div>
    </section>
  );
}
