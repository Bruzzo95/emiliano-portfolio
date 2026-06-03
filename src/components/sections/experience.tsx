"use client";

import { BriefcaseBusiness, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/lib/language-context";

export function ExperienceTimeline() {
  const { copy } = useLanguage();

  return (
    <section id="experience" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={copy.experience.eyebrow}
            title={copy.experience.title}
            description={copy.experience.description}
          />
        </Reveal>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-[#3CCEB8] via-white/10 to-[#8B5CF6] md:block" />
          <div className="space-y-5">
            {copy.experience.items.map((experience, index) => (
              <Reveal key={`${experience.company}-${experience.period}`} delay={index * 0.04}>
                <div className="relative md:pl-12">
                  <div className="absolute left-[9px] top-7 hidden size-3 rounded-full bg-[#3CCEB8] shadow-[0_0_24px_rgba(60,206,184,0.7)] md:block" />
                  <Card className="p-6 md:p-7">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
                          <BriefcaseBusiness size={14} className="text-[#3CCEB8]" />
                          {experience.period}
                        </div>
                        <h3 className="text-2xl font-semibold text-white">{experience.company}</h3>
                        <p className="mt-1 text-base font-medium text-[#3CCEB8]">{experience.role}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <MapPin size={16} />
                        {experience.location}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-300">
                      {experience.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.stack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
