export function StudioSeal({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}) {
  const pathId = `${id}-ring`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={`studio-seal ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path
          id={pathId}
          d="M60 60 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0"
        />
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <text fill="currentColor" fontSize="8" letterSpacing="2.2">
        <textPath href={`#${pathId}`}>
          HELLO · THE DESK · KF · HELLO · THE DESK · KF ·
        </textPath>
      </text>
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill="currentColor"
        fontSize="18"
        fontFamily="var(--font-fraunces), serif"
      >
        KF
      </text>
    </svg>
  );
}
