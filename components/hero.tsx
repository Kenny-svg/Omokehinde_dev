import { profile, shell } from "@/lib/content";
import { HeroIllustration } from "@/components/hero-illustration";
import { StudioSeal } from "@/components/studio-seal";

const facts = ["Three years in", "React, TypeScript, Vue", "Screens and contracts"];

export function Hero() {
  return (
    <section id="top" className="pt-28 pb-16 md:pt-32 md:pb-24">
      <div className={`${shell} grid items-end gap-10 lg:grid-cols-12 lg:gap-0`}>
        <div className="relative z-10 lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <p
            data-hero-line="1"
            className="text-[11px] uppercase tracking-[0.22em] text-copper"
          >
            <span className="theme-web2">01 — Pull up a chair</span>
            <span className="theme-web3">The lamp is on</span>
          </p>
          <h1
            data-hero-enter="name"
            className="mt-6 font-serif text-[clamp(4rem,8.4vw,7.5rem)] leading-[0.86] tracking-[-0.045em] text-ink"
          >
            <span className="block">{profile.given}</span>
            <span className="name-rule block italic">{profile.family}</span>
          </h1>
          <p
            data-hero-line="4"
            className="mt-8 text-[11px] uppercase tracking-[0.2em] text-ink-soft"
          >
            {profile.role}
          </p>
          <p
            data-hero-line="5"
            className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft"
          >
            {profile.summary}
          </p>
          <ul
            data-hero-line="5"
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[11px] uppercase tracking-[0.16em] text-ink"
          >
            {facts.map((fact) => (
              <li key={fact} className="studio-ticket">
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div
          data-hero-enter="art"
          className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pl-6"
        >
          <div className="pointer-events-none absolute -top-6 right-0 z-10 w-24 text-copper md:-top-10 md:w-28">
            <StudioSeal id="hero-seal" />
          </div>
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
