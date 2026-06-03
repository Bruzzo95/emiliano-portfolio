"use client";

import { Code2, Cpu, Gauge, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/lib/language-context";

const pillarIcons = [Layers, Gauge, Cpu, ShieldCheck, Smartphone, Code2];

export function About() {
  const { copy } = useLanguage();

  return (
    <section id="about" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={copy.about.eyebrow}
            title={copy.about.title}
            description={copy.about.description}
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {copy.about.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Layers;
            return (
              <Reveal key={pillar.title} delay={index * 0.04}>
                <Card className="h-full p-6">
                  <div className="mb-5 grid size-11 place-items-center rounded-[8px] border border-white/10 bg-white/[0.04] text-[#3CCEB8]">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{pillar.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
