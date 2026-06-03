"use client";

import { Download, Menu, Send, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LanguageSwitch } from "@/components/ui/language-switch";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { copy } = useLanguage();
  const profile = copy.profile;
  const navItems = [
    { label: copy.nav.home, href: "#home" },
    { label: copy.nav.about, href: "#about" },
    { label: copy.nav.experience, href: "#experience" },
    { label: copy.nav.projects, href: "#projects" },
    { label: copy.nav.skills, href: "#skills" },
    { label: copy.nav.contact, href: "#contact" },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/[0.08] bg-[#0B1120]/75 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:px-5">
        <a href="#home" className="flex items-center gap-3" aria-label={copy.nav.home}>
          <span className="brand-avatar relative size-9 shrink-0 overflow-hidden rounded-full p-[1.5px]">
            <span className="relative block size-full overflow-hidden rounded-full bg-[#151C2E]">
              <Image
                src="/logo-avatar.jpeg"
                alt="Emiliano Bruzzone"
                fill
                priority
                sizes="36px"
                className="brand-avatar-image object-cover"
              />
            </span>
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Emiliano Bruzzone</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitch />
          <Button href={profile.cvUrl} download variant="secondary" className="px-4">
            <Download size={16} />
            CV
          </Button>
          <Button href={`mailto:${profile.email}`} className="px-4">
            <Send size={16} />
            {copy.nav.contact}
          </Button>
        </div>

        <div className="ml-auto mr-2 lg:hidden">
          <LanguageSwitch />
        </div>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        className={cn(
          "mx-auto mt-3 max-w-7xl overflow-hidden rounded-[8px] border border-white/[0.08] bg-[#0B1120]/95 shadow-2xl backdrop-blur-2xl transition-all duration-300 lg:hidden",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="flex flex-col p-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button href={profile.cvUrl} download variant="secondary" className="px-3">
              <Download size={16} />
              CV
            </Button>
            <Button href={`mailto:${profile.email}`} className="px-3">
              <Send size={16} />
              {copy.contact.labels.email}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
