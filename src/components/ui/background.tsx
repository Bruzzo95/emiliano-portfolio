export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0B1120]">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(60,206,184,0.14),transparent_28%),linear-gradient(225deg,rgba(139,92,246,0.16),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_18%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(180deg,transparent,black_18%,black_78%,transparent)]" />
      <div className="noise-overlay absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
