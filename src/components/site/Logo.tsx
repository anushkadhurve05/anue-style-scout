export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

export function Logo({ tagline = true, className = "" }: { tagline?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="relative font-serif text-3xl tracking-[0.32em] pl-[0.32em] text-foreground">
        ANUE
        <Star className="absolute -top-1 -right-3 h-2.5 w-2.5 text-gold" />
      </span>
      {tagline && (
        <span className="mt-1.5 text-[0.55rem] tracking-[0.34em] text-muted-foreground">
          FASHION · BEAUTY · LIFESTYLE
        </span>
      )}
    </span>
  );
}
