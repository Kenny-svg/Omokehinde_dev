"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";

gsap.registerPlugin(ScrollTrigger);

function ScrollMotion() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal;
        const from =
          kind === "left"
            ? { x: -78, autoAlpha: 0 }
            : kind === "right"
              ? { x: 78, autoAlpha: 0 }
              : kind === "scale"
                ? { y: 56, scale: 0.9, autoAlpha: 0 }
                : { y: 68, autoAlpha: 0 };

        gsap.set(el, from);
        const tween = gsap.to(el, {
          x: 0,
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          paused: true,
          onComplete: () => {
            gsap.set(el, { clearProps: "transform" });
          },
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) tween.restart();
            else gsap.set(el, from);
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const trigger = el.closest("[data-parallax-root]") ?? el;
        gsap.fromTo(
          el,
          { yPercent: 5, scale: 1.08 },
          {
            yPercent: -5,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("themechange", refresh);
    const timer = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("themechange", refresh);
      ctx.revert();
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(ticker);
      gsap.ticker.lagSmoothing(500);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setEnabled(!media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  if (!enabled) return children;

  return (
    <ReactLenis
      root
      autoRaf={false}
      options={{
        lerp: 0.08,
        autoRaf: false,
        anchors: { offset: -72 },
      }}
    >
      <ScrollMotion />
      {children}
    </ReactLenis>
  );
}
