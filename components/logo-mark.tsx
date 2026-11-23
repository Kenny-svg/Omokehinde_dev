export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g transform="translate(32 32) skewX(-8) translate(-32 -32)">
        <path
          fill="currentColor"
          d="M9 8h8v42H9zM7 8h12v3.2H7zM7 46.8h12V50H7zM17 30l16-20h7L23 31zM16 32l20 18h-7L14 33zM42 14h7v34h-7zM42 14h16v3.4H42zM42 29h12v3.4H42z"
        />
        <path fill="var(--copper)" d="M8 55h46v3.2H8z" />
      </g>
    </svg>
  );
}
