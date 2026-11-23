import { projects, shell } from "@/lib/content";
import { DeviceFrame } from "@/components/device-frame";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-8 md:py-12">
      <div className={shell}>
        <div data-reveal className="max-w-xl">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-copper">
            <span>02</span>
            <span className="h-px w-8 bg-copper" aria-hidden />
            <span>Work</span>
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-ink md:text-5xl">
            Selected work
          </h2>
        </div>

        <ol className="mt-12 border-t border-line">
          {projects.map((project, index) => {
            return (
              <li
                key={project.title}
                data-reveal={index % 2 === 1 ? "right" : "left"}
                className={`grid items-center gap-8 border-b border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-12 ${
                  index % 2 === 1 ? "lg:[&_.work-copy]:order-2" : ""
                }`}
              >
                <div className="work-copy lg:col-span-6">
                  <p className="work-index font-serif italic tracking-[0.14em] text-copper">
                    {project.index}
                  </p>
                  <h3 className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.4rem)] leading-[0.95] tracking-[-0.03em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
                    {project.summary}
                  </p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-ink">
                    {project.stack}
                  </p>
                  <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-ink-soft">{project.lane}</span>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-copper underline decoration-copper/30 underline-offset-4 hover:decoration-copper"
                    >
                      Live
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink underline decoration-ink/25 underline-offset-4 hover:text-copper hover:decoration-copper"
                      >
                        GitHub
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </p>
                </div>
                <div className="min-w-0 lg:col-span-6">
                  <DeviceFrame
                    index={index}
                    title={project.title}
                    url={project.live}
                    image={project.image}
                    alt={project.alt}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
