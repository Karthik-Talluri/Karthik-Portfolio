"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, FileText } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const hasResume = Boolean(PERSONAL_INFO.resumePdfUrl);

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#08080c]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
        {/* Centered Logo */}
        <Link
          href="/#home"
          className="inline-flex items-center gap-2 text-lg font-bold text-purple-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple-500/40 bg-purple-500/15 font-mono text-sm font-bold text-purple-300">
            KT
          </span>
          <span className="text-white">{PERSONAL_INFO.name}</span>
        </Link>

        {/* Centered Navigation Links */}
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-purple-400 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
          {hasResume && PERSONAL_INFO.resumePdfUrl ? (
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download="Karthik-Talluri-CV.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-300 transition-colors hover:text-purple-200 sm:text-sm"
            >
              <FileText className="h-3.5 w-3.5" />
              Download CV
            </a>
          ) : (
            <span
              title="Resume PDF not added yet"
              className="inline-flex cursor-not-allowed items-center gap-1.5 text-xs font-medium text-zinc-500 sm:text-sm"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume (Soon)
            </span>
          )}
        </div>

        {/* Contact Summary Row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400">
          {PERSONAL_INFO.email ? (
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-purple-300"
            >
              <Mail className="h-3.5 w-3.5 text-purple-400" />
              {PERSONAL_INFO.email}
            </a>
          ) : null}
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-purple-400" />
            {PERSONAL_INFO.location}
          </span>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            &copy; 2026 {PERSONAL_INFO.name} &middot; {PERSONAL_INFO.university}
          </p>

          <Link
            href="/#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-purple-500/40 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 text-purple-400" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
