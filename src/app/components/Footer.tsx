"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-title",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="relative">
      {/* CTA section with gradient */}
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, #000716 0%, #1a1a5c 50%, #3d3daa 100%)" }}
      >
        {/* Large title */}
        <h2
          className="footer-title font-display text-center px-4 z-10 relative"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
        >
          Let&apos;s discuss
          <br />
          your project
        </h2>

        {/* Hero image behind text */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[65vw] max-w-[750px] z-0 opacity-80">
          <Image
            src="/images/hero-nova.avif"
            alt="Nova Horizon"
            width={750}
            height={620}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Bottom section */}
      <div className="bg-navy px-6 lg:px-10 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-white mb-12"
            style={{
              fontSize: "clamp(1.25rem, 2vw, 1.667rem)",
              lineHeight: "1",
              letterSpacing: "-0.01em",
              fontWeight: 500,
            }}
          >
            Tell us about your idea,
            <br />
            and we&apos;ll help turn it into
            <br />
            a successful Web3 product
          </p>

          {/* Two CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="https://t.me/novahorizon_io"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-white text-navy hover:bg-white/90 transition-colors"
              style={{ fontSize: "1.25rem", fontWeight: 500, padding: "1.5625rem", width: "15.175rem", height: "4.375rem", gap: "1.3rem" }}
            >
              <span>Get started</span>
              <span className="flex items-center gap-3">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
                <svg className="w-3 h-3 text-navy/40" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 10L10 2M10 2H4M10 2v6" />
                </svg>
              </span>
            </a>
            <a
              href="mailto:hello@novahorizon.io"
              className="flex items-center justify-between border border-white/20 text-white hover:bg-white/5 transition-colors"
              style={{ fontSize: "1.25rem", fontWeight: 500, padding: "1.5625rem", width: "15.25rem", height: "4.5rem", gap: "1.3rem" }}
            >
              <span>Contact Email</span>
              <span className="flex items-center gap-3">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 8l9 6 9-6M3 8v10h18V8M3 8l9-4 9 4" />
                </svg>
                <svg className="w-3 h-3 text-white/40" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 10L10 2M10 2H4M10 2v6" />
                </svg>
              </span>
            </a>
          </div>

          {/* Footer links */}
          <div className="flex items-center justify-center gap-6 text-[0.8125rem] text-white/40">
            <a href="https://x.com/novahorizon_io" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors flex items-center gap-1">
              Company
              <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 10L10 2M10 2H4M10 2v6" />
              </svg>
            </a>
            <a
              href="https://drive.google.com/file/d/1Sisa_Hlr6OraRdWcDOem_yJ3Evy0vI23/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors flex items-center gap-1"
            >
              Privacy Policy
              <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 10L10 2M10 2H4M10 2v6" />
              </svg>
            </a>
            <a href="https://x.com/novahorizon_io" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors flex items-center gap-1">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 10L10 2M10 2H4M10 2v6" />
              </svg>
            </a>
            <a
              href="https://www.relate.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors flex items-center gap-1"
            >
              Made by Relate
              <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 10L10 2M10 2H4M10 2v6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
