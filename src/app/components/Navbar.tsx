"use client";

import { useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-navy/80 backdrop-blur-xl navbar-animate"
    >
      <div className="w-full px-6 lg:px-10 h-[3.5rem] flex items-center justify-between">
        {/* Left links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-[0.8125rem] text-link hover:text-white transition-colors">
            Industry trust
          </a>
          <a href="#expertise" className="text-[0.8125rem] text-link hover:text-white transition-colors">
            Our expertise
          </a>
        </div>

        {/* Center logo */}
        <a href="#" className="absolute left-1/2 -translate-x-1/2">
          <img
            src="/images/NovaHorizon_Logo+Txt_White.svg"
            alt="Nova Horizon"
            className="h-5"
          />
        </a>

        {/* Right links */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://x.com/novahorizon_io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="https://t.me/novahorizon_io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.8125rem] text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
          >
            Let&apos;s connect
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 10L10 2M10 2H4M10 2v6" />
            </svg>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 ml-auto"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-[1.5px] bg-white transition-all ${menuOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-white mt-1.5 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-white mt-1.5 transition-all ${menuOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-navy px-6 py-6 flex flex-col gap-4 border-t border-white/5">
          <a href="#services" onClick={() => setMenuOpen(false)} className="text-link">Industry trust</a>
          <a href="#expertise" onClick={() => setMenuOpen(false)} className="text-link">Our expertise</a>
          <a href="https://t.me/novahorizon_io" target="_blank" rel="noopener noreferrer" className="text-white/80">
            Let&apos;s connect
          </a>
        </div>
      )}
    </nav>
  );
}
