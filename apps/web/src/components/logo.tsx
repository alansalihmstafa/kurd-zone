import { cn } from "@/lib/cn";

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-grad shadow-glow">
        <svg viewBox="0 0 32 32" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* stylized "K" + sun (Kurdistan flag motif) */}
          <path d="M7 5v22" />
          <path d="M7 16l11-11" />
          <path d="M7 16l11 11" />
          <circle cx="24" cy="16" r="2.6" fill="currentColor" stroke="none" />
        </svg>
        <span className="absolute inset-0 rounded-xl bg-shine pointer-events-none" />
      </span>
      {withText && (
        <span className="font-display text-xl font-bold tracking-tight">
          Kurd<span className="text-brand-400">Zone</span>
        </span>
      )}
    </span>
  );
}
