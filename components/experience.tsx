import { experience, protocols, shell } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 md:py-28">
      <div className={`${shell} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-copper">
              <span>03</span>
              <span className="h-px w-8 bg-copper" aria-hidden />
              <span>Experience</span>
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] md:text-5xl">
              The roles
            </h2>
          </div>
        </div>

        <ol className="border-l border-line lg:col-span-8">
          {experience.map((job) => (
            <li key={job.org} data-reveal className="relative pb-14 pl-7 md:pl-10">
              <span
                className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-copper"
                aria-hidden
              />
              <p className="text-[11px] uppercase tracking-[0.18em] text-copper">
                {job.dates}
              </p>
              <h3 className="mt-2 font-serif text-3xl tracking-[-0.03em] md:text-4xl">
                {job.role}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">
                {job.org} · {job.place}
              </p>
              {job.note ? (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                  {job.note}
                </p>
              ) : null}
              <ul className="mt-5 max-w-xl space-y-3 text-[15px] leading-relaxed text-ink">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="pl-4 [text-indent:-0.7rem]">
                    <span className="text-copper" aria-hidden>
                      —
                    </span>{" "}
                    {bullet}
                  </li>
                ))}
              </ul>

              {job.related ? (
                <div className="studio-slip mt-8 max-w-xl border border-line bg-paper-deep/70 p-5 md:p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-copper">
                    Within the group
                  </p>
                  <h4 className="mt-2 font-serif text-2xl tracking-[-0.03em]">
                    {job.related.org}
                  </h4>
                  <p className="mt-1 text-sm text-ink-soft">
                    {job.related.role} · {job.related.dates}
                  </p>
                  <p className="mt-2 text-sm text-ink-soft">{job.related.detail}</p>
                  <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink">
                    {job.related.bullets.map((bullet) => (
                      <li key={bullet} className="pl-4 [text-indent:-0.7rem]">
                        <span className="text-copper" aria-hidden>
                          —
                        </span>{" "}
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          ))}

          <li data-reveal className="relative pl-7 md:pl-10">
            <span
              className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-copper"
              aria-hidden
            />
            <p className="text-[11px] uppercase tracking-[0.18em] text-copper">
              Independent protocols
            </p>
            <h3 className="mt-2 font-serif text-3xl tracking-[-0.03em] md:text-4xl">
              Vault and treasury
            </h3>
            <ul className="mt-5 max-w-xl space-y-4">
              {protocols.map((protocol) => (
                <li key={protocol.title}>
                  <a
                    href={protocol.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-serif text-xl text-ink underline decoration-copper/40 underline-offset-4 hover:text-copper"
                  >
                    {protocol.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                    {protocol.summary}
                  </p>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
