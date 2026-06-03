import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-[linear-gradient(135deg,#3CCEB8,#8B5CF6)] text-white shadow-[0_16px_55px_rgba(60,206,184,0.22)] hover:shadow-[0_18px_70px_rgba(139,92,246,0.28)]",
  secondary:
    "border-white/10 bg-white/[0.04] text-white hover:border-[#3CCEB8]/50 hover:bg-white/[0.07]",
  ghost:
    "border-transparent bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]",
};

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CCEB8]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
