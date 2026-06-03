"use client";

import { LockKeyhole, MoveUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/lib/language-context";

export function FeaturedProjects() {
  const { copy, language } = useLanguage();
  const statusLabels = {
    Private: copy.projects.privateLabel,
    Professional: language === "es" ? "Profesional" : "Professional",
    "Case Study": language === "es" ? "Caso profesional" : "Case Study",
  };

  return (
    <section id="projects" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={copy.projects.eyebrow}
            title={copy.projects.title}
            description={copy.projects.description}
          />
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2">
          {copy.projects.items.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.04}>
              <Card className="flex h-full flex-col p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      <LockKeyhole size={14} className="text-[#3CCEB8]" />
                      {statusLabels[project.status]}
                    </div>
                    <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition group-hover:border-[#3CCEB8]/40 group-hover:text-white">
                    <MoveUpRight size={18} />
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">{project.description}</p>

                <div className="mt-6 grid gap-4 text-sm leading-6 md:grid-cols-3">
                  <div>
                    <p className="font-semibold text-white">{copy.projects.problem}</p>
                    <p className="mt-2 text-slate-400">{project.problem}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{copy.projects.solution}</p>
                    <p className="mt-2 text-slate-400">{project.solution}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{copy.projects.impact}</p>
                    <p className="mt-2 text-slate-400">{project.impact}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
