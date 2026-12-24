type LogoProps = {
  className?: string;
};

/**
 * Ligatur KH shared-stem: batang kiri dipakai bersama oleh K dan H,
 * crossbar H keluar dari titik temu K. Geometri sama dengan public/favicon.svg.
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
      <rect
        width="32"
        height="32"
        rx="6"
        fill="#062B43"
        stroke="#639FC2"
        strokeWidth="1.5"
      />

      <g stroke="#F4F1EA" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 6v20" />
        <path d="M21.5 6L7 16" />
        <path d="M7 16l14.5 10" />
        <path d="M25 6v20" />
        <path d="M7 16h18" />
      </g>

      <circle cx="30" cy="27" r="1.3" fill="#639FC2" />
    </svg>
  );
}
