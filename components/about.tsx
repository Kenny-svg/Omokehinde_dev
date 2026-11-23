import { certifications, education, profile, shell } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className={`${shell} grid gap-12 lg:grid-cols-12`}>
        <div data-reveal="left" className="lg:col-span-6">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-copper">
            <span>05</span>
            <span className="h-px w-8 bg-copper" aria-hidden />
            <span>About</span>
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] md:text-5xl">
            The person at the desk
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {profile.about}
          </p>
        </div>

        <div data-reveal="right" className="lg:col-span-5 lg:col-start-8">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-copper">
            School
          </h3>
          <ul className="mt-4 space-y-5">
            {education.map((item) => (
              <li key={item.title}>
                <p className="font-serif text-2xl tracking-[-0.03em]">{item.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{item.place}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink">
                  {item.dates}
                </p>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-[11px] uppercase tracking-[0.18em] text-copper">
            Paper on the wall
          </h3>
          <ul className="mt-4 space-y-3">
            {certifications.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-ink-soft">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
