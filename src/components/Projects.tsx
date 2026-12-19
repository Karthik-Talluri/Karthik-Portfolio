"use client";

import { useState } from "react";
import {
  ExternalLink,
  Image as ImageIcon,
  CheckCircle2,
  Info,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [notice, setNotice] = useState<string | null>(null);

  const handlePlaceholderClick = (linkType: "GitHub" | "Live Demo") => {
    setNotice(
      `${linkType} link for ${project.title} is a placeholder. Add the URL in src/data/portfolio.ts.`
    );
    window.setTimeout(() => {
      setNotice((current) =>
        current?.includes(linkType) ? null : current
      );
    }, 3500);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15151e] transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45 hover:shadow-2xl hover:shadow-purple-950/25">
      {/* Screenshot Area */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#1b1b28] via-[#12121b] to-[#0b0b10]">
        {project.screenshotSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.screenshotSrc}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="bg-grid-pattern absolute inset-0 opacity-60"
            />
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
                <ImageIcon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-zinc-200">
                {project.screenshotLabel}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Add a screenshot in{" "}
                <code className="font-mono text-purple-300/80">public/</code>{" "}
                and set{" "}
                <code className="font-mono text-purple-300/80">
                  screenshotSrc
                </code>
              </p>
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <h3 className="text-xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          <span className="text-xs font-medium text-purple-400">
            {project.tagline}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          {project.description}
        </p>

        {/* Key Features */}
        <ul className="mt-5 space-y-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-zinc-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Placeholders */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="mb-2.5 text-xs font-medium text-zinc-400">
            {project.techNote}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech.label}
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                  tech.isPlaceholder
                    ? "border border-dashed border-zinc-700 bg-white/[0.02] text-zinc-400"
                    : "border border-purple-500/30 bg-purple-500/10 text-purple-200"
                }`}
              >
                {tech.label}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handlePlaceholderClick("GitHub")}
              className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-700 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-purple-500/50 hover:text-white"
            >
              <GithubIcon className="h-4 w-4 text-purple-400" />
              GitHub (Placeholder)
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-purple-500"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handlePlaceholderClick("Live Demo")}
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600/20 px-4 py-2.5 text-sm font-medium text-purple-200 ring-1 ring-purple-500/40 transition-colors hover:bg-purple-600/35 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo (Placeholder)
            </button>
          )}
        </div>

        {notice ? (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-3.5 py-2.5 text-xs text-purple-200"
          >
            <Info className="h-4 w-4 shrink-0 text-purple-400" />
            <span>{notice}</span>
          </div>
        ) : null}
      </div>
    </article>
  );
}

const FILTERS = ["All", "NearNeed", "VanguardScore"] as const;

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.title === activeFilter);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/5 bg-[#0e0e13] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Projects"
            description="Featured work showcasing NearNeed and VanguardScore."
          />

          {/* Filter Pills (matching template Portfolio section) */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/25"
                      : "border border-white/10 bg-[#15151e] text-zinc-300 hover:border-purple-500/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div
            className={`grid gap-8 ${
              visibleProjects.length === 1
                ? "mx-auto max-w-2xl grid-cols-1"
                : "lg:grid-cols-2"
            }`}
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
