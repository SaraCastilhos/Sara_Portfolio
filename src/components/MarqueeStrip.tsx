interface MarqueeStripProps {
  items: string[];
  ariaLabel: string;
}

export function MarqueeStrip({ items, ariaLabel }: MarqueeStripProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label={ariaLabel}
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 py-3.5 transition-colors duration-200"
    >
      <div className="marquee-viewport">
        <div className="marquee-track">
          {repeated.map((label, idx) => {
            const isItalic = idx % 2 === 1;
            return (
              <div
                key={`${label}-${idx}`}
                className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
              >
                <span
                  className={
                    isItalic
                      ? 'font-serif-display text-sm italic text-[var(--ink-primary)] sm:text-[15px]'
                      : 'font-mono-tech text-xs font-medium tracking-wide uppercase text-[var(--ink-secondary)] sm:text-[13px]'
                  }
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rotate-45 ${
                    idx % 2 === 0 ? 'bg-[var(--accent-rose)]' : 'bg-[var(--accent-blue)]'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
