import { GraduationCap, Calendar, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-white/5 bg-[#070709] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic Background"
            description="Current undergraduate degree and specialisation."
          />

          <div className="relative rounded-2xl border border-purple-500/25 bg-gradient-to-br from-[#12121b] to-[#0c0c11] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {PERSONAL_INFO.university}
                  </h3>
                  <p className="mt-1 text-base font-medium text-purple-300">
                    {PERSONAL_INFO.degree}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
                    <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                    Specialisation: {PERSONAL_INFO.specialisation}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300">
                <Calendar className="h-3.5 w-3.5 text-purple-400" />
                Expected Graduation: {PERSONAL_INFO.expectedGraduation}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

