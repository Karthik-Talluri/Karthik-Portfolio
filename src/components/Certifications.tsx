import { Award, Calendar, Link2, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-white/5 bg-[#09090d] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Credentials & Certifications"
            description="Verified courses and certifications will be showcased here."
          />

          {CERTIFICATIONS.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-white/15 bg-[#101017] p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100">
                No Certifications Added Yet
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Add verified certificates to the{" "}
                <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-purple-300">
                  CERTIFICATIONS
                </code>{" "}
                array in{" "}
                <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-purple-300">
                  src/data/portfolio.ts
                </code>{" "}
                to display them here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101017] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                >
                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-purple-400" />
                      <span>{cert.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link2 className="h-3.5 w-3.5 text-purple-400" />
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-purple-300 hover:text-purple-200"
                        >
                          {cert.credentialId}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span>{cert.credentialId}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
