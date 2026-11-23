"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

export function ScrollTop() {
  const [shown, setShown] = useState(false);
  const lenis = useLenis((instance) => {
    setShown(instance.scroll > 520);
  });

  useEffect(() => {
    if (lenis) return;
    const onScroll = () => setShown(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lenis]);

  return (
    <button
      type="button"
      className={`scroll-hand${shown ? " is-shown" : ""}`}
      aria-label="Scroll to top"
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? 0 : -1}
      onClick={() => {
        if (lenis) lenis.scrollTo(0, { duration: 1.1 });
        else window.scrollTo({ top: 0, behavior: "auto" });
      }}
    >
      <svg viewBox="0 0 78 100" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="hand-cue" d="M24 14C22 6 15 6 12 1" />
        <path className="hand-cue" d="M40 14C42 5 50 5 53 0" />
        <g className="hand-lift">
          <path
            fill="var(--paper)"
            d="M27 8c4.4 0 8 3.6 8 8v28c6-2 18 2 22 12 3.4 8.4.4 18-7 22 2.6 3.2 3.6 8 1.6 12.2C49.2 96 40 100 30 98c-8-1.6-14-8-14-16 0-2-.2-4-.6-6-7 1.2-13-4.4-12-11.4 1-6.2 7-9.6 13-7.6V16c0-4.4 3.6-8 8-8h2.6Z"
          />
          <path d="M38 58c6-1.5 14 1 17 6" />
          <path d="M36 72c6-1.5 13 1 16 6" />
          <circle cx="27" cy="16" r="1.55" fill="var(--copper)" stroke="none" />
        </g>
      </svg>
    </button>
  );
}
