interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 40 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#000000" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        stroke="#27272a"
        strokeWidth="2"
      />
      <path
        d="M32 14V26"
        stroke="#38bdf8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 26L18 40"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 26L46 40"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M18 40H46"
        stroke="#27272a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="14" r="5" fill="#38bdf8" />
      <rect
        x="27"
        y="21"
        width="10"
        height="10"
        rx="2"
        fill="#0a0a0a"
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <circle cx="18" cy="42" r="5" fill="#ffffff" />
      <circle
        cx="46"
        cy="42"
        r="5"
        fill="#0a0a0a"
        stroke="#38bdf8"
        strokeWidth="2.5"
      />
      <rect
        x="20"
        y="51"
        width="24"
        height="3"
        rx="1.5"
        fill="#38bdf8"
        opacity="0.85"
      />
    </svg>
  );
}
