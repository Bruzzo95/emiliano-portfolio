"use client";

import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/lib/language-context";

export function Education() {
  const { copy } = useLanguage();

  return (
    <section className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={copy.education.eyebrow}
            title={copy.education.title}
          />
        </Reveal>

        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {copy.education.items.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.05}>
              <Card className="h-full p-6">
                <div className="mb-5 grid size-11 place-items-center rounded-[8px] border border-white/10 bg-white/[0.04] text-[#3CCEB8]">
                  <GraduationCap size={22} />
                </div>
                <p className="text-sm font-semibold text-[#3CCEB8]">{item.period}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.degree}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.institution}</p>
                <p className="mt-1 text-sm text-slate-500">{item.location}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
