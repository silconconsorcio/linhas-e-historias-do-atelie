export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M46 18c10 12-16 16-6 28s-18 10-26 4"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 5"
        className="stroke-primary-foreground"
      />
      <path
        d="M17 47 46 18"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="stroke-primary-foreground"
      />
      <circle cx="42.5" cy="21.5" r="1.8" className="fill-primary" />
    </svg>
  );
}
