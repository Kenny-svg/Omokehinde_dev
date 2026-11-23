"use client";

import { useSyncExternalStore, useState } from "react";

type Theme = "web2" | "web3";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("themechange", onStoreChange);
  return () => window.removeEventListener("themechange", onStoreChange);
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "web3" ? "web3" : "web2";
}

function getServerSnapshot(): Theme {
  return "web2";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const brassId = "door-brass";
  const [wash, setWash] = useState<{ x: number; y: number; id: number } | null>(
    null,
  );

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "web2" ? "web3" : "web2";
    const rect = event.currentTarget.getBoundingClientRect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.dataset.theme = next;
    localStorage.setItem("kenhub-theme", next);
    window.dispatchEvent(new Event("themechange"));
    if (!reduce) {
      setWash({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        id: Date.now(),
      });
    }
  }

  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={theme === "web3"}
        aria-label={theme === "web3" ? "Switch to Web2 theme" : "Switch to Web3 theme"}
        onClick={toggle}
        className="door-handle"
        data-open={theme === "web3"}
        suppressHydrationWarning
      >
        <svg viewBox="0 0 88 44" className="door-svg" aria-hidden="true">
          <defs>
            <linearGradient id={brassId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6e4c4" />
              <stop offset="0.45" stopColor="#c4843c" />
              <stop offset="1" stopColor="#6a3b1e" />
            </linearGradient>
          </defs>
          <rect className="door-plate" x="1.5" y="8" width="46" height="28" rx="2" />
          <circle className="door-screw" cx="7" cy="13.5" r="1.15" />
          <circle className="door-screw" cx="7" cy="30.5" r="1.15" />
          <circle className="door-screw" cx="42" cy="13.5" r="1.15" />
          <circle className="door-screw" cx="42" cy="30.5" r="1.15" />
          <circle className="door-keyhole" cx="24" cy="31.2" r="1.15" />
          <g className="door-lever">
            <circle cx="24" cy="20" r="7.2" fill={`url(#${brassId})`} />
            <rect x="29" y="16.6" width="36" height="6.8" rx="3.4" fill={`url(#${brassId})`} />
            <circle cx="67" cy="20" r="4.5" fill={`url(#${brassId})`} />
            <circle cx="24" cy="20" r="1.7" className="door-spindle" />
          </g>
        </svg>
        <span className="door-seam" />
        <span className="door-word hidden sm:inline">turn</span>
      </button>
      {wash ? (
        <span
          key={wash.id}
          className="theme-wash"
          style={{ ["--x" as string]: `${wash.x}px`, ["--y" as string]: `${wash.y}px` }}
          onAnimationEnd={() => setWash(null)}
        />
      ) : null}
    </>
  );
}
