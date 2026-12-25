import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Target,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { PROJECTS } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);

  if (!project) {
    return { title: "Project Not Found | Karthik Talluri" };
  }

  return {
    title: `${project.title} | Karthik Talluri`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#070709] text-[#f4f4f6]">
      <Navbar />

      <main className="flex-1">
        {/* Hero / Introduction Header */}
        <section className="relative overflow-hidden border-b border-white/5 bg-[#0b0b0f] py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-[340px] w-[480px] rounded-full bg-purple-600/15 blur-[130px]"
          />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#15151e] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-purple-500/50 hover:text-white sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 text-purple-400" />
              Back to Projects
            </Link>

            <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block text-xs font-semibold tracking-widest text-purple-400 uppercase">
                  {project.tagline}
                </span>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {project.title}
                </h1>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-500"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </div>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {project.introduction}
            </p>
          </div>
        </section>

        {/* Problem Statement & Proposed Solution */}
        <section className="border-b border-white/5 bg-[#0e0e13] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                      <Target className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      Problem Statement
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      Proposed Solution
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* How the Application Works */}
        <section className="border-b border-white/5 bg-[#0b0b0f] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                  <Layers className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  How the Application Works
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {project.howItWorks.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-2xl border border-white/10 bg-[#15151e] p-6"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/15 font-mono text-xs font-bold text-purple-300">
                      0{index + 1}
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {project.architectureFlow ? (
                <div className="mt-6 rounded-2xl border border-purple-500/20 bg-[#15151e] p-5">
                  <p className="text-xs font-semibold tracking-wider text-purple-400 uppercase">
                    Application Request Flow
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    {project.architectureFlow}
                  </p>
                </div>
              ) : null}
            </Reveal>
          </div>
        </section>

        {/* Main Features */}
        <section className="border-b border-white/5 bg-[#0e0e13] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="mb-8 text-2xl font-bold text-white">
                Main Features
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {project.detailedFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-white/10 bg-[#15151e] p-6 transition-colors hover:border-purple-500/35"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-purple-400" />
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Technology Stack & Development Process */}
        <section className="border-b border-white/5 bg-[#0b0b0f] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      Technology Stack
                    </h2>
                  </div>
                  <p className="text-sm text-zinc-400">{project.techNote}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.label}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium ${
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

                <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                      <Wrench className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      Development Process &amp; Challenges
                    </h2>
                  </div>
                  {project.developmentChallengesNote ? (
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {project.developmentChallengesNote}
                    </p>
                  ) : (
                    <p className="text-sm leading-relaxed text-zinc-400">
                      Development process notes and technical challenges will be
                      added here from the {project.title} repository.
                    </p>
                  )}

                  {project.challengesList && project.challengesList.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-300 sm:text-sm">
                      {project.challengesList.map((challenge) => (
                        <li key={challenge} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              {(project.testingList && project.testingList.length > 0) ||
              (project.futureEnhancements &&
                project.futureEnhancements.length > 0) ? (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {project.testingList && project.testingList.length > 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                      <h3 className="text-base font-bold text-white">
                        Testing &amp; Validation
                      </h3>
                      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                        {project.testingList.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {project.futureEnhancements &&
                  project.futureEnhancements.length > 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#15151e] p-6 sm:p-8">
                      <h3 className="text-base font-bold text-white">
                        Future Enhancements
                      </h3>
                      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                        {project.futureEnhancements.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </Reveal>
          </div>
        </section>

        {/* Screenshots */}
        <section className="bg-[#0e0e13] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="mb-6 text-2xl font-bold text-white">
                Application Screenshots
              </h2>

              {project.screenshots.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#15151e]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        className="aspect-video w-full object-cover"
                      />
                      <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-zinc-400">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#15151e] p-10 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium text-zinc-200">
                    No screenshots added yet for {project.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Add screenshots to{" "}
                    <code className="font-mono text-purple-300">public/</code>{" "}
                    and list them in{" "}
                    <code className="font-mono text-purple-300">
                      screenshots
                    </code>{" "}
                    inside{" "}
                    <code className="font-mono text-purple-300">
                      src/data/portfolio.ts
                    </code>
                    .
                  </p>
                </div>
              )}

              {/* Bottom Navigation & Live Demo */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#15151e] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-500/50 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 text-purple-400" />
                  Back to Projects
                </Link>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-600/20 transition-colors hover:bg-purple-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

