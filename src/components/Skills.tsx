import { Code2, Cpu, Layers, BrainCircuit, Terminal, Palette, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS = [Code2, Wrench, Cpu];

const SKILL_RINGS = [
  { label: "Python", value: "Core Skill", progress: 80, icon: Terminal },
  { label: "HTML", value: "Core Skill", progress: 85, icon: Code2 },
  { label: "CSS", value: "Core Skill", progress: 80, icon: Layers },
  { label: "UI/UX Design", value: "Core Skill", progress: 75, icon: Palette },
  { label: "AI & ML", value: "Specialisation", progress: 75, icon: BrainCircuit },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/5 bg-[#0b0b0f] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Technical Skills"
            description="Core domains and editable skill placeholders tailored to your engineering profile."
          />

          {/* 3-Column Charcoal Cards (matching template Services grid) */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
              return (
                <div
                  key={category.title}
                  className="group rounded-2xl border border-white/10 bg-[#15151e] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-purple-400">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                          skill.isPlaceholder
                            ? "border border-dashed border-zinc-700 bg-white/[0.02] text-zinc-400"
                            : "border border-purple-500/30 bg-purple-500/10 text-purple-200"
                        }`}
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Circular Skill Rings Row (matching template) */}
          <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {SKILL_RINGS.map((ring) => {
              const RingIcon = ring.icon;
              const radius = 34;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset =
                circumference - (ring.progress / 100) * circumference;

              return (
                <div key={ring.label} className="flex flex-col items-center">
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg
                      className="h-24 w-24 -rotate-90"
                      viewBox="0 0 84 84"
                      aria-hidden="true"
                    >
                      <circle
                        cx="42"
                        cy="42"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="42"
                        cy="42"
                        r={radius}
                        fill="none"
                        stroke="#9333ea"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <RingIcon className="absolute h-6 w-6 text-zinc-200" />
                  </div>
                  <p className="mt-2 text-xs font-semibold text-purple-400">
                    {ring.value}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-300">
                    {ring.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
