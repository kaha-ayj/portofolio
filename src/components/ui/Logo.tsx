type LogoProps = {
  className?: string;
};

/**
 * Monogram KH: batang kiri K menyatu dengan crossbar H, digambar dengan
 * garis Warm White berujung bulat di atas bidang Deep Navy.
 * Geometri sama dengan public/favicon.svg.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`h-8 w-8 shrink-0 transition-[filter] duration-200 group-hover:brightness-110 ${className}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="4" fill="#062B43" />

      <g stroke="#F4F1EA" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.45 9.05v13.9" />
        <path d="M25.55 9.05v13.9" />
        <path d="M6.45 16h19.1" />
        <path d="M6.45 16l11.88-6.95" />
        <path d="M6.45 16l11.88 6.95" />
      </g>
    </svg>
  );
}
