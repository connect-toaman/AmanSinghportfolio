interface MonogramLogoProps {
  className?: string;
  size?: number;
}

export function MonogramLogo({ className = '', size = 36 }: MonogramLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Aman Kumar Singh AS monogram"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />
      <path
        d="M16 46L26.5 18H31L36 31.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <path d="M20.5 36.5H33" stroke="currentColor" strokeOpacity="0.72" strokeWidth="2" />
      <path
        d="M47 22.5C47 19.8 44.2 18 40.8 18C37.2 18 34.8 19.9 34.8 22.7C34.8 25.8 37.6 27.1 41.2 28.4C45 29.8 47.6 31.3 47.6 35.1C47.6 39 44.3 41.5 40 41.5C36 41.5 33.4 39.5 32.8 36.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
