export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="hero-draw h-auto w-full text-ink"
      role="img"
      aria-label="Line drawing of a desk, a window, and an interface on the screen"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle className="desk-glow" cx="74" cy="64" r="22" fill="var(--copper)" stroke="none" />
      <path
        data-draw="1"
        pathLength={1}
        d="M28 18 H214 V214 H28 Z M121 18 V214 M28 110 H214"
      />
      <circle data-draw="2" pathLength={1} cx="74" cy="64" r="16" />
      <circle data-wash cx="74" cy="64" r="7" fill="var(--copper)" stroke="none" />
      <path
        data-draw="2"
        pathLength={1}
        d="M148 46 H196 M156 68 H208 M42 214 V176 H62 V154 H82 V188 H102 V164 H124 V214 M136 214 V168 H156 V142 H176 V180 H196 V158 H206 V214"
      />

      <path d="M12 292 L36 360 H624 L600 292 Z" fill="var(--paper)" stroke="none" />
      <path
        data-draw="3"
        pathLength={1}
        d="M12 292 H600 M12 292 L36 360 H624 L600 292"
      />

      <path d="M236 72 H520 V250 H236 Z" fill="var(--paper)" stroke="none" />
      <path
        data-draw="4"
        pathLength={1}
        d="M236 72 H520 V250 H236 Z M252 88 H504 V234 H252 Z M252 112 H504 M302 112 V234 M348 250 V304 M404 250 V304 M322 304 H430"
      />
      <path data-wash d="M318 128 H392 V174 H318 Z" fill="var(--copper)" stroke="none" />
      <path
        data-draw="5"
        pathLength={1}
        d="M406 128 H488 V174 H406 Z M318 190 H488 M318 206 H460 M318 222 H400"
      />
      <rect className="desk-caret" x="404" y="218" width="10" height="2.4" fill="currentColor" stroke="none" />

      <path d="M40 268 L156 250 L176 328 L60 346 Z" fill="var(--paper)" stroke="none" />
      <path
        d="M188 274 H232 C232 274 238 316 210 316 C182 316 188 274 188 274"
        fill="var(--paper)"
        stroke="none"
      />
      <path d="M540 278 H596 L582 334 H554 Z" fill="var(--paper)" stroke="none" />
      <path
        data-draw="6"
        pathLength={1}
        d="M40 268 L156 250 L176 328 L60 346 Z M54 278 L70 338 M78 286 L138 272 M86 306 L146 292 M188 274 H232 C232 274 238 316 210 316 C182 316 188 274 188 274 M232 286 C250 286 250 306 232 306 M540 278 H596 L582 334 H554 Z M248 334 L304 322"
      />
      <g className="desk-plant" fill="none">
        <path data-draw="6" pathLength={1} d="M568 278 C568 236 528 222 518 194" />
        <path data-draw="6" pathLength={1} d="M568 278 C574 232 618 220 628 184" />
        <path data-draw="6" pathLength={1} d="M568 274 C540 248 560 214 544 188" />
      </g>
      <g className="desk-steam" fill="none">
        <path d="M196 266 C196 248 212 250 212 234" />
        <path d="M208 262 C220 246 204 238 216 222" />
        <path d="M220 268 C232 252 216 244 228 228" />
      </g>
    </svg>
  );
}
