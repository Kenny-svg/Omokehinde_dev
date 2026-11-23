export function ChainIllustration() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="hero-draw h-auto w-full text-ink"
      role="img"
      aria-label="Line drawing of linked blocks, a wallet, and orbiting nodes"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="320" cy="210" r="148" data-draw="1" pathLength={1} />
      <circle cx="320" cy="210" r="96" data-draw="2" pathLength={1} />
      <g className="orbit">
        <circle cx="320" cy="62" r="7" fill="var(--copper)" stroke="none" />
        <circle cx="468" cy="210" r="5" />
        <circle cx="176" cy="292" r="5" />
      </g>
      <path
        data-draw="3"
        pathLength={1}
        d="M120 168 H250 V292 H120 Z M250 206 H292 M392 206 H470 M470 148 H590 V272 H470 Z"
      />
      <path data-wash d="M142 190 H228 V246 H142 Z" fill="var(--copper)" stroke="none" />
      <path
        data-draw="4"
        pathLength={1}
        d="M492 170 H568 M492 192 H548 M492 214 H560 M318 132 L362 158 V210 L318 236 L274 210 V158 Z"
      />
      <path
        data-draw="5"
        pathLength={1}
        d="M318 158 V188 M300 176 H336 M274 184 L176 150 M362 184 L470 168"
      />
      <circle data-draw="6" pathLength={1} cx="176" cy="150" r="16" />
      <circle data-wash cx="176" cy="150" r="5" fill="var(--copper)" stroke="none" />
    </svg>
  );
}
