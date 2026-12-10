interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({inverted = false}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={inverted ? '#1E293B' : '#0F172A'}
        />
        <path
          d="M19 45V19H44V26.5H27.5V29.5H40.5V36.5H27.5V45H19Z"
          fill="#34D399"
        />
        <circle cx="44" cy="42" r="5" fill="#10B981" />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        Funngro
      </span>
    </span>
  );
}
