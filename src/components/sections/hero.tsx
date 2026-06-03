"use client";

import { ArrowDownRight, Download, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  const { copy } = useLanguage();
  const profile = copy.profile;

  return (
    <section id="home" className="relative overflow-hidden px-5 pb-16 pt-32 sm:pt-36 lg:min-h-screen lg:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.04fr_0.96fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300 backdrop-blur">
            <Sparkles size={16} className="text-[#3CCEB8]" />
            {copy.hero.availability}
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#3CCEB8]">
            {profile.role}
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300 sm:text-2xl">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects">
              {copy.hero.viewProjects}
              <ArrowDownRight size={18} />
            </Button>
            <Button href={profile.cvUrl} download variant="secondary">
              <Download size={18} />
              {copy.hero.downloadCv}
            </Button>
            <Button href={`mailto:${profile.email}`} variant="ghost">
              <Mail size={18} />
              {copy.hero.contactMe}
            </Button>
          </div>

          <div className="mt-8 flex max-w-2xl flex-wrap gap-2">
            {profile.coreBadges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <motion.div
            className="absolute -left-3 top-8 h-12 w-16 rotate-12 rounded-[8px] border border-[#3CCEB8]/25 bg-[#3CCEB8]/10 sm:-left-7 sm:h-14 sm:w-18"
            animate={{ y: [0, -14, 0], rotate: [12, 16, 12], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-3 bottom-12 h-18 w-12 -rotate-12 rounded-[8px] border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 sm:-right-7 sm:h-20 sm:w-14"
            animate={{ y: [0, 16, 0], rotate: [-12, -16, -12], opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative aspect-square rounded-full bg-[linear-gradient(135deg,#3CCEB8,#8B5CF6)] p-[2px] shadow-[0_0_90px_rgba(60,206,184,0.20),0_0_120px_rgba(139,92,246,0.18)]">
            <div className="relative size-full overflow-hidden rounded-full border border-white/10 bg-[#151C2E]">
              {!imageFailed ? (
                <Image
                  src="/profile.jpeg"
                  alt={copy.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 340px"
                  className="object-cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="grid size-full place-items-center bg-[linear-gradient(145deg,rgba(60,206,184,0.2),transparent_32%),linear-gradient(145deg,#111827,#151C2E)]">
                  <span className="text-7xl font-semibold text-white sm:text-8xl">{profile.initials}</span>
                </div>
              )}
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
