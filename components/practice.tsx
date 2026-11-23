import { practice, shell } from "@/lib/content";

export function Practice() {
  return (
    <section id="practice" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className={shell}>
        <div data-reveal className="max-w-xl">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-copper">
            <span>04</span>
            <span className="h-px w-8 bg-copper" aria-hidden />
            <span>The kit</span>
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] md:text-5xl">
            What I reach for
          </h2>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {practice.map((group) => (
            <div key={group.title} data-reveal="scale" className="practice-card">
              <h3 className="border-b border-line pb-3 font-serif text-2xl tracking-[-0.03em]">
                {group.title}
              </h3>
              <ul className="mt-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-line/80 py-2.5 text-sm text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
