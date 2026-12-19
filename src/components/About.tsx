"use client";

import { Download, User } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const hasResume = Boolean(PERSONAL_INFO.resumePdfUrl);

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/5 bg-[#0e0e13] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="About Me"
            description={`${PERSONAL_INFO.degree} · Specialising in ${PERSONAL_INFO.specialisation}`}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Portrait Area */}
            <div className="flex justify-center lg:col-span-5">
              <div className="flex h-80 w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#15151e] text-center">
                {PERSONAL_INFO.profilePhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PERSONAL_INFO.profilePhotoUrl}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center p-6">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300">
                      <User className="h-10 w-10" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-200">
                      Profile Photo Area
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {PERSONAL_INFO.name} &middot; {PERSONAL_INFO.university}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Bio & Download CV CTA */}
            <div className="lg:col-span-7">
              <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                <p>
                  I am{" "}
                  <span className="font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </span>
                  , an undergraduate student pursuing a{" "}
                  <span className="text-purple-300">
                    {PERSONAL_INFO.degree}
                  </span>{" "}
                  with a specialisation in{" "}
                  <span className="text-purple-300">
                    {PERSONAL_INFO.specialisation}
                  </span>{" "}
                  at {PERSONAL_INFO.university} (Expected Graduation:{" "}
                  {PERSONAL_INFO.expectedGraduation}).
                </p>
                <p className="text-zinc-400">
                  Driven by a strong interest in artificial intelligence,
                  machine learning, and clean user-centered design, I enjoy
                  combining Python programming with HTML, CSS, and UI/UX
                  principles to build practical, intuitive web applications.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-[#14141c] p-4 text-xs sm:text-sm">
                <div>
                  <span className="text-zinc-500">University</span>
                  <p className="mt-0.5 font-medium text-zinc-200">
                    {PERSONAL_INFO.university}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Location</span>
                  <p className="mt-0.5 font-medium text-zinc-200">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                {hasResume && PERSONAL_INFO.resumePdfUrl ? (
                  <a
                    href={PERSONAL_INFO.resumePdfUrl}
                    download="Karthik-Talluri-CV.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-500"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Add your resume PDF in public/ and set resumePdfUrl in src/data/portfolio.ts"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/15 bg-[#15151e] px-6 py-3 text-sm font-semibold text-zinc-500 opacity-75"
                  >
                    <Download className="h-4 w-4" />
                    Download CV (Coming Soon)
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
