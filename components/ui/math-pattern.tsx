import { cn } from "@/lib/utils";

const heroSymbols = [
  { char: "π", className: "right-[6%] top-[12%] text-7xl md:text-8xl" },
  { char: "∑", className: "right-[18%] top-[55%] text-5xl md:text-6xl" },
  { char: "∫", className: "left-[4%] top-[20%] text-6xl md:text-7xl" },
  { char: "√", className: "left-[12%] bottom-[18%] text-5xl md:text-6xl" },
  { char: "Δ", className: "right-[32%] top-[8%] text-4xl md:text-5xl" },
  { char: "θ", className: "left-[28%] bottom-[12%] text-4xl md:text-5xl" },
  { char: "∞", className: "right-[8%] bottom-[22%] text-5xl md:text-6xl" },
];

export function MathHeroPattern({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="math-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#math-hero-grid)" />
      </svg>
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="math-hero-axis" width="192" height="192" patternUnits="userSpaceOnUse">
            <path d="M 96 0 L 96 192 M 0 96 L 192 96" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#math-hero-axis)" />
      </svg>
      {heroSymbols.map((symbol) => (
        <span
          key={symbol.char}
          className={cn(
            "absolute font-mono font-light text-white/15 select-none",
            symbol.className,
          )}
        >
          {symbol.char}
        </span>
      ))}
    </div>
  );
}

export function MathGridBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div className="absolute inset-0 bg-math-grid opacity-80" />
      <span className="absolute right-[5%] top-[8%] font-mono text-5xl text-amesa-accent/8 select-none">
        f(x)
      </span>
      <span className="absolute bottom-[10%] left-[6%] font-mono text-4xl text-amesa-primary/8 select-none">
        ∑
      </span>
    </div>
  );
}

export function MathTagline({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-100/90 sm:text-sm",
        className,
      )}
    >
      <span className="text-white/70">∑</span> Mathematics education{" "}
      <span className="text-white/50">·</span> Limpopo{" "}
      <span className="text-white/70">π</span>
    </p>
  );
}
