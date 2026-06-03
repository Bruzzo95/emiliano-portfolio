import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[8px] border border-white/[0.08] bg-[#111827]/80 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#3CCEB8]/35 hover:shadow-[0_28px_100px_rgba(60,206,184,0.12)]",
        "before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(135deg,rgba(60,206,184,0.16),transparent_34%),linear-gradient(315deg,rgba(139,92,246,0.14),transparent_30%)] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
