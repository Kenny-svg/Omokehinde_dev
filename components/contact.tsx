import { profile, shell } from "@/lib/content";
import { StudioSeal } from "@/components/studio-seal";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: profile.phone, href: profile.phoneHref },
  { label: "Download CV", href: profile.cv, download: "Kehinde-Fagbenro-CV.pdf" },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className={shell}>
        <div data-reveal>
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-copper">
                <span>06</span>
                <span className="h-px w-8 bg-copper" aria-hidden />
                <span>Contact</span>
              </p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] md:text-5xl">
                Come say hello
              </h2>
            </div>
            <div className="theme-web2 pointer-events-none hidden w-24 shrink-0 text-copper md:block md:w-28">
              <StudioSeal id="contact-seal" />
            </div>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 block max-w-4xl font-serif text-[clamp(2rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.04em] text-ink underline decoration-copper/40 decoration-1 underline-offset-[0.12em] hover:text-copper hover:decoration-copper"
          >
            <span className="block">kennyfagbenro44</span>
            <span className="block italic text-copper">@gmail.com</span>
          </a>
        </div>

        <ul data-reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  {...("download" in link ? { download: link.download } : {})}
                  className="text-[11px] uppercase tracking-[0.18em] text-ink underline decoration-ink/25 underline-offset-4 hover:text-copper hover:decoration-copper"
                >
                  {link.label}
                  {external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <footer className="mt-20 flex items-end justify-between gap-6 border-t border-line pt-6 text-ink-soft">
          <p className="max-w-md text-sm leading-relaxed">
            Frontend engineer. I build interfaces in React, TypeScript, and Vue.
          </p>
          <span className="shrink-0 text-[11px] uppercase tracking-[0.18em]">2026</span>
        </footer>
      </div>
    </section>
  );
}
