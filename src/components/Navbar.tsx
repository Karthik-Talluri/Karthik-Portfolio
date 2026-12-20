"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hasResume = Boolean(PERSONAL_INFO.resumePdfUrl);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-[#0b0b0f]/90 backdrop-blur-xl shadow-lg shadow-black/40"
          : "border-b border-transparent bg-[#0b0b0f]/75 backdrop-blur-md"
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        {/* Left Logo */}
        <Link
          href="/#home"
          className="group inline-flex items-center gap-2 text-lg font-bold tracking-tight text-purple-400 transition-colors hover:text-purple-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/40 bg-purple-500/15 font-mono text-sm font-bold text-purple-300">
            KT
          </span>
          <span className="hidden text-sm font-semibold text-white sm:inline">
            {PERSONAL_INFO.name}
          </span>
        </Link>

        {/* Center Nav Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-purple-400"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          {hasResume && PERSONAL_INFO.resumePdfUrl ? (
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Resume PDF not added yet"
              className="cursor-not-allowed rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-500 opacity-65"
            >
              Resume
            </button>
          )}
          <Link
            href="/#contact"
            className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-purple-600/25 transition-all hover:bg-purple-500"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-200 transition-colors hover:border-purple-500/40 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#0e0e14]/95 px-4 pt-3 pb-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-purple-400"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3">
              {hasResume && PERSONAL_INFO.resumePdfUrl ? (
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex-1 rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/50"
                >
                  Resume
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Resume PDF not added yet"
                  className="flex-1 cursor-not-allowed rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-500 opacity-65"
                >
                  Resume (Soon)
                </button>
              )}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="flex-1 rounded-lg bg-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-purple-500"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
