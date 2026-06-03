"use client";

import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { copy } = useLanguage();
  const profile = copy.profile;

  return (
    <footer className="border-t border-white/[0.08] px-5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-white">{profile.name}</p>
          <p>{profile.role}</p>
        </div>
        <p>{copy.footer.builtWith} - {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
