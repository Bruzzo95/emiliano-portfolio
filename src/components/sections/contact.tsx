"use client";

import { Download, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/lib/language-context";

export function Contact() {
  const { copy } = useLanguage();
  const profile = copy.profile;
  const contactItems = [
    { icon: Mail, label: copy.contact.labels.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: copy.contact.labels.linkedin, value: "linkedin.com/in/emiliano-bruzzone-b0b77a152", href: profile.linkedin },
    { icon: MapPin, label: copy.contact.labels.location, value: profile.location, href: null },
    { icon: Phone, label: copy.contact.labels.whatsapp, value: profile.phone, href: `https://wa.me/${profile.phone.replace(/[^0-9]/g, "")}` },
  ];

  return (
    <section id="contact" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={copy.contact.eyebrow}
            title={copy.contact.title}
            description={copy.contact.description}
          />
        </Reveal>

        <Reveal>
          <Card className="mx-auto max-w-5xl p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <h3 className="text-2xl font-semibold text-white">Emiliano Bruzzone</h3>
                <p className="mt-3 text-base leading-7 text-slate-400">{copy.contact.summary}</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={profile.cvUrl} download variant="secondary">
                    <Download size={18} />
                    {copy.contact.downloadCv}
                  </Button>
                </div>
              </div>

              <div className="grid gap-3">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-center gap-4 rounded-[8px] border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-[#3CCEB8]/35 hover:bg-white/[0.05]">
                      <span className="grid size-10 shrink-0 place-items-center rounded-[8px] bg-[#3CCEB8]/10 text-[#3CCEB8]">
                        <Icon size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          {item.label}
                        </span>
                        <span className="mt-1 block truncate text-sm font-medium text-slate-200">{item.value}</span>
                      </span>
                    </div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}>
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-5 flex max-w-5xl items-center justify-center gap-2 rounded-[8px] border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-center text-sm text-slate-400">
            <MessageCircle size={16} className="text-[#8B5CF6]" />
            {copy.contact.caseStudyNote}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
