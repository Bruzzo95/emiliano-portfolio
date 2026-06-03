"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex h-10 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      aria-label="Language selector"
    >
      <Languages size={15} className="ml-2 text-[#3CCEB8]" aria-hidden="true" />
      {(["es", "en"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          className={cn(
            "min-w-9 rounded-full px-2.5 py-1.5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CCEB8]",
            language === item
              ? "bg-[linear-gradient(135deg,#3CCEB8,#8B5CF6)] text-white shadow-[0_8px_28px_rgba(60,206,184,0.2)]"
              : "hover:bg-white/[0.06] hover:text-white",
          )}
          aria-pressed={language === item}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
