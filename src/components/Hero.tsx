"use client";

import { Mail, FileText, User, GraduationCap, Code2 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Hero() {
  const hasResume = Boolean(PERSONAL_INFO.resumePdfUrl);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/5 bg-[#0b0b0f] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[520px] rounded-full bg-purple-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Intro, Title, Socials, CTAs, Stats Bar */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-zinc-400">Hi I am</p>
              <p className="mt-1 text-xl font-semibold text-zinc-200 sm:text-2xl">
                {PERSONAL_INFO.name}
              </p>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-purple-400 sm:text-5xl lg:text-6xl">
                AI &amp; ML
                <span className="mt-1 block text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  ECE Undergraduate
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {PERSONAL_INFO.degree} &middot; Specialising in{" "}
                <span className="text-zinc-200">
                  {PERSONAL_INFO.specialisation}
                </span>{" "}
                at {PERSONAL_INFO.university}.
              </p>

              {/* Circular Icon Row */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#projects"
                  aria-label="View Projects"
                  title="Projects"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#15151d] text-zinc-300 transition-colors hover:border-purple-500/60 hover:text-purple-300"
                >
                  <Code2 className="h-4 w-4" />
                </a>
                <a
                  href="#education"
                  aria-label="Education"
                  title="Education"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#15151d] text-zinc-300 transition-colors hover:border-purple-500/60 hover:text-purple-300"
                >
                  <GraduationCap className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Contact"
                  title="Contact"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#15151d] text-zinc-300 transition-colors hover:border-purple-500/60 hover:text-purple-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
                {hasResume && PERSONAL_INFO.resumePdfUrl ? (
                  <a
                    href={PERSONAL_INFO.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Resume PDF"
                    title="Open Resume (PDF)"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#15151d] text-zinc-300 transition-colors hover:border-purple-500/60 hover:text-purple-300"
                  >
                    <FileText className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-label="Resume PDF not added yet"
                    title="Resume PDF not added yet"
                    className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-[#15151d] text-zinc-500 opacity-60"
                  >
                    <FileText className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Dual CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-lg bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-500"
                >
                  Hire Me
                </a>
                {hasResume && PERSONAL_INFO.resumePdfUrl ? (
                  <a
                    href={PERSONAL_INFO.resumePdfUrl}
                    download="Karthik-Talluri-CV.pdf"
                    className="rounded-lg border border-white/20 bg-transparent px-7 py-3 text-sm font-semibold text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-purple-500/60 hover:text-white"
                  >
                    Download CV
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Add your resume PDF in public/ and set resumePdfUrl in src/data/portfolio.ts"
                    className="cursor-not-allowed rounded-lg border border-white/15 bg-transparent px-7 py-3 text-sm font-semibold text-zinc-500 opacity-70"
                  >
                    Download CV (Coming Soon)
                  </button>
                )}
              </div>

              {/* 3-Column Stats Bar */}
              <div className="mt-10 inline-grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-[#14141c] px-2 py-4 sm:px-4">
                <div className="px-4 sm:px-6">
                  <p className="text-lg font-bold text-purple-400 sm:text-xl">
                    {PERSONAL_INFO.expectedGraduation}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Expected Grad
                  </p>
                </div>
                <div className="px-4 sm:px-6">
                  <p className="text-lg font-bold text-purple-400 sm:text-xl">
                    2
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Featured Projects
                  </p>
                </div>
                <div className="px-4 sm:px-6">
                  <p className="text-lg font-bold text-purple-400 sm:text-xl">
                    AI &amp; ML
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Specialisation
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Circular Profile Photo Area */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border border-purple-500/20 bg-[#15151e] shadow-2xl shadow-purple-950/30 sm:h-96 sm:w-96">
                {PERSONAL_INFO.profilePhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PERSONAL_INFO.profilePhotoUrl}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300">
                      <User className="h-10 w-10" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-200">
                      Profile Photo Area
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Add your photo in{" "}
                      <code className="font-mono text-purple-300/80">
                        public/
                      </code>{" "}
                      &amp; set{" "}
                      <code className="font-mono text-purple-300/80">
                        profilePhotoUrl
                      </code>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
