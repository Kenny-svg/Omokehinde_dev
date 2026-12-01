"use client";

import { useEffect, useState } from "react";
import { nav, profile, shell } from "@/lib/content";
import { LogoMark } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export function Nav() {
  const [active, setActive] = useState<string>("work");

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: string = nav[0].id;
      for (const item of nav) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) current = item.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 overflow-visible border-b border-line bg-paper/85 backdrop-blur-md"
      style={{ position: "fixed", zIndex: 40 }}
    >
      <div className={`${shell} grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-3 sm:flex sm:flex-nowrap sm:justify-between sm:gap-x-6 sm:py-3.5`}>
        <a href="#top" className="flex items-center gap-2.5 text-ink" aria-label={profile.name}>
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="font-serif text-[1.05rem] leading-none tracking-[-0.03em]">
            {profile.given}
            <span className="hidden sm:inline"> {profile.family}</span>
          </span>
        </a>
        <div className="sm:order-3">
          <ThemeToggle />
        </div>
        <nav aria-label="Page" className="col-span-2 sm:order-2 sm:col-auto">
          <ul className="flex justify-between gap-x-3 sm:justify-end sm:gap-x-6">
            {nav.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={current ? "true" : undefined}
                    className={`text-[10px] uppercase tracking-[0.14em] transition-colors sm:text-[11px] sm:tracking-[0.18em] ${
                      current ? "text-copper" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={profile.cv}
                download="Kehinde-Fagbenro-CV.pdf"
                className="text-[10px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink sm:text-[11px] sm:tracking-[0.18em]"
              >
                CV
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
