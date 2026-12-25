import styles from "./PerfumeBottle.module.css";

interface PerfumeBottleProps {
  id: string;
  name: string;
}

export default function PerfumeBottle({ id, name }: PerfumeBottleProps) {
  const glassGradientId = `${id}-glass`;
  const liquidGradientId = `${id}-liquid`;
  const capGradientId = `${id}-cap`;

  return (
    <svg
      className={styles.bottle}
      viewBox="0 0 300 420"
      role="img"
      aria-labelledby={`${id}-title`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={`${id}-title`}>{`Flacon illustré de ${name}`}</title>
      <defs>
        <linearGradient id={glassGradientId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--bottle-glass)" stopOpacity=".78" />
          <stop offset=".48" stopColor="var(--bottle-glass)" stopOpacity=".38" />
          <stop offset="1" stopColor="var(--bottle-glass)" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id={liquidGradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--bottle-liquid-light)" />
          <stop offset="1" stopColor="var(--bottle-liquid)" />
        </linearGradient>
        <linearGradient id={capGradientId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--color-gold)" />
          <stop offset=".48" stopColor="var(--color-gold-highlight)" />
          <stop offset="1" stopColor="var(--color-gold)" />
        </linearGradient>
      </defs>

      <ellipse
        cx="150"
        cy="381"
        rx="82"
        ry="12"
        fill="var(--color-illustration-shadow)"
        opacity=".12"
      />
      <rect x="124" y="46" width="52" height="62" rx="7" fill={`url(#${capGradientId})`} />
      <path
        d="M132 53v48"
        stroke="var(--color-paper)"
        strokeOpacity=".38"
        strokeWidth="2"
      />
      <rect x="113" y="99" width="74" height="37" rx="8" fill={`url(#${capGradientId})`} />
      <path
        d="M95 127h110l21 26v183c0 20-12 32-32 32h-88c-20 0-32-12-32-32V153z"
        fill={`url(#${glassGradientId})`}
        stroke="var(--color-paper)"
        strokeOpacity=".8"
        strokeWidth="3"
      />
      <path
        d="M82 153v181c0 12 4 20 12 25"
        fill="none"
        stroke="var(--color-paper)"
        strokeOpacity=".56"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M218 157v174c0 12-4 19-11 24"
        fill="none"
        stroke="var(--color-paper)"
        strokeOpacity=".32"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M86 287h128v48c0 12-8 19-20 19h-88c-12 0-20-7-20-19z"
        fill={`url(#${liquidGradientId})`}
        opacity=".76"
      />
      <rect
        x="82"
        y="205"
        width="136"
        height="99"
        rx="2"
        fill="var(--color-paper)"
        stroke="var(--color-gold)"
        strokeOpacity=".58"
      />
      <path d="M94 219h112" stroke="var(--color-gold)" strokeOpacity=".7" />
      <text
        x="150"
        y="242"
        fill="var(--color-ink)"
        fontFamily="Georgia, serif"
        fontSize="12"
        letterSpacing="3"
        textAnchor="middle"
      >
        MATELOR
      </text>
      <text
        x="150"
        y="269"
        fill="var(--color-ink)"
        fontFamily="Georgia, serif"
        fontSize="12"
        textAnchor="middle"
      >
        {name}
      </text>
      <text
        x="150"
        y="288"
        fill="var(--color-muted)"
        fontFamily="Arial, sans-serif"
        fontSize="6"
        letterSpacing="2"
        textAnchor="middle"
      >
        EAU DE PARFUM · 50 ML
      </text>
    </svg>
  );
}
