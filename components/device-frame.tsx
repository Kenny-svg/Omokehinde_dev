"use client";

import { useEffect, useState } from "react";
import { deviceKind, deviceSpecs, type DeviceSpec } from "@/lib/devices";

function addressOf(url: string) {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === "/" ? "" : parsed.pathname;
    return `${parsed.host}${path}`.replace(/\/$/, "");
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

const previewHosts = new Set([
  "fundall.io",
  "www.fundall.io",
  "beyondpkg.com",
  "www.beyondpkg.com",
  "qiniruk.manaknightdigital.com",
  "abiola-smoky.vercel.app",
  "flareramp.vercel.app",
  "local-dao-seven.vercel.app",
]);

function frameSrc(url: string, screenW: number) {
  try {
    if (previewHosts.has(new URL(url).hostname)) {
      return `/preview?url=${encodeURIComponent(url)}&w=${screenW}`;
    }
  } catch {
    return url;
  }
  return url;
}

function BrowserChrome({ title, url }: { title: string; url: string }) {
  return (
    <div className="chrome-toolbar" aria-hidden>
      <div className="chrome-row">
        <span className="chrome-lights">
          <span />
          <span />
          <span />
        </span>
        <span className="chrome-tab">{title}</span>
      </div>
      <div className="chrome-omnibox">
        <svg viewBox="0 0 12 12" aria-hidden>
          <rect x="2.2" y="5.2" width="7.6" height="5.2" rx="1" />
          <path d="M3.8 5.2 V3.6 a2.2 2.2 0 0 1 4.4 0 V5.2" />
        </svg>
        <span>{addressOf(url)}</span>
      </div>
    </div>
  );
}

function LiveScreen({
  spec,
  url,
  title,
  image,
  alt,
}: {
  spec: DeviceSpec;
  url: string;
  title: string;
  image: string;
  alt: string;
}) {
  const [armed, setArmed] = useState(false);
  const [blocked, setBlocked] = useState(() => {
    try {
      return new URL(url).hostname.endsWith("fundall.io");
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!armed) return;
    const onPointer = (event: PointerEvent) => {
      const viewport = (event.target as HTMLElement | null)?.closest?.(".device-viewport");
      if (!viewport) setArmed(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setArmed(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [armed]);

  return (
    <div
      className={`device-viewport${armed ? " is-live" : ""}`}
      style={{ aspectRatio: `${spec.screenW} / ${spec.screenH}` }}
      data-lenis-prevent={armed ? "" : undefined}
    >
      <div className="device-scale">
        <div
          className="device-canvas"
          style={{ ["--vw" as string]: spec.screenW, ["--vh" as string]: spec.screenH }}
        >
          {spec.chrome ? <BrowserChrome title={title} url={url} /> : null}
          {spec.notch ? (
            <span className="laptop-notch" aria-hidden>
              <span />
            </span>
          ) : null}
          <div
            className={`device-page${blocked ? " is-still" : ""}`}
            style={{ position: "relative", pointerEvents: armed ? "auto" : "none" }}
          >
            {blocked ? (
              <img className="device-still" src={image} alt={alt} />
            ) : (
              <iframe
                src={frameSrc(url, spec.screenW)}
                title={`${title} live site`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={(event) => {
                  try {
                    void event.currentTarget.contentWindow?.location.href;
                  } catch {
                    setBlocked(true);
                  }
                }}
              />
            )}
            {spec.island === "dynamic" ? <span className="dynamic-island" aria-hidden /> : null}
            {spec.island === "hole" ? <span className="punch-hole" aria-hidden /> : null}
            {spec.home ? <span className="home-bar" aria-hidden /> : null}
          </div>
          <span className="glass-sheen" aria-hidden />
        </div>
      </div>
      {!armed ? (
        <button type="button" className="device-arm" onClick={() => setArmed(true)}>
          <span style={{ whiteSpace: "nowrap" }}>Click to scroll</span>
        </button>
      ) : null}
      {armed ? (
        <button
          type="button"
          className="device-disarm"
          style={{ whiteSpace: "nowrap" }}
          onClick={() => setArmed(false)}
        >
          Done
        </button>
      ) : null}
    </div>
  );
}

export function DeviceFrame({
  index,
  title,
  url,
  image,
  alt,
}: {
  index: number;
  title: string;
  url: string;
  image: string;
  alt: string;
}) {
  const kind = deviceKind(index);
  const spec = deviceSpecs[kind];
  const screen = <LiveScreen spec={spec} url={url} title={title} image={image} alt={alt} />;

  return (
    <figure className={`device device-${kind}${kind === "iphone" || kind === "android" ? " device-phone" : ""}`}>
      {kind === "desktop" ? (
        <>
          <div className="desktop-display">
            <span className="desktop-camera" aria-hidden />
            <div className="desktop-glass">{screen}</div>
          </div>
          <div className="desktop-stand" aria-hidden>
            <div className="desktop-neck" />
            <div className="desktop-foot" />
          </div>
        </>
      ) : null}

      {kind === "laptop" ? (
        <>
          <div className="laptop-lid">
            <div className="laptop-glass">{screen}</div>
          </div>
        </>
      ) : null}

      {kind === "tablet" ? (
        <div className="tablet-body">
          <span className="tablet-camera" aria-hidden />
          <div className="tablet-glass">{screen}</div>
        </div>
      ) : null}

      {kind === "iphone" || kind === "android" ? (
        <div className="phone-body">
          <span className="phone-key phone-key-action" aria-hidden />
          <span className="phone-key phone-key-volume-up" aria-hidden />
          <span className="phone-key phone-key-volume-down" aria-hidden />
          <span className="phone-key phone-key-power" aria-hidden />
          <div className="phone-glass">{screen}</div>
        </div>
      ) : null}

      <figcaption className="device-label">
        {spec.label}
        <small>
          {spec.screenW} × {spec.screenH}
        </small>
      </figcaption>
    </figure>
  );
}
