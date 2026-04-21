import type { PropsWithChildren, ReactNode } from "react";

type SectionCardProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}>;

export function SectionCard({
  title,
  subtitle,
  rightSlot,
  className,
  children,
}: SectionCardProps) {
  return (
    <section
      className={`rounded-2xl border border-emerald-400/20 bg-emerald-950/40 p-4 shadow-[0_0_0_1px_rgba(16,185,129,0.05)] ${className ?? ""}`}
    >
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-emerald-50">{title}</h2>
          {subtitle ? (
            <p className="text-sm text-emerald-100/70">{subtitle}</p>
          ) : null}
        </div>
        {rightSlot}
      </header>
      {children}
    </section>
  );
}
