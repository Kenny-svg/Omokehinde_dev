"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { LogoMark } from "@/components/logo-mark";
import {
  certifications,
  education,
  experience,
  practice,
  profile,
  projects,
  protocols,
} from "@/lib/content";

const views = ["projects", "experience", "about", "contact"] as const;
type View = (typeof views)[number];

const titles: Record<View, string> = {
  projects: "Projects",
  experience: "Experience",
  about: "About",
  contact: "Contact",
};

const skillLabels = ["Frontend", "Web3", "Tools"];

function readView(): View {
  const id = window.location.hash.replace("#", "");
  if (id === "work") return "projects";
  return views.includes(id as View) ? (id as View) : "projects";
}

export function Feed() {
  const [view, setView] = useState<View>("projects");
  const column = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const sync = () => {
      setView(readView());
      lenisRef.current?.scrollTo(0, { immediate: true });
      column.current?.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const wrapper = column.current;
    const content = wrapper?.querySelector<HTMLElement>("[data-lenis-content]");
    if (!wrapper || !content) return;
    const lenis = new Lenis({
      wrapper,
      content,
      autoRaf: true,
      lerp: 0.12,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [view]);

  return (
    <div className="relative z-10 flex h-dvh w-full font-medium">
      <aside className="hidden h-dvh w-1/4 min-w-0 shrink-0 flex-col justify-between px-3 py-2 lg:flex">
        <div>
          <a href="#projects" className="mb-1 flex h-12 w-12 items-center justify-center text-ink" aria-label={profile.name}>
            <LogoMark className="h-8 w-8" />
          </a>
          <SideNav view={view} />
          <a
            href={profile.cv}
            download="Kehinde-Fagbenro-CV.pdf"
            className="mx-2 mt-3 block rounded-full bg-ink px-6 py-3 text-center text-[15px] font-semibold text-paper"
          >
            Download CV
          </a>
        </div>
        <div className="mb-2 flex items-center gap-2 rounded-full px-3 py-2">
          <Avatar className="h-10 w-10" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold leading-5">{profile.name}</p>
            <p className="truncate text-[14px] leading-5 text-ink-soft">@Kenny-svg</p>
          </div>
          <ThemeButton />
        </div>
      </aside>

      <section ref={column} className="h-dvh min-w-0 w-full overflow-y-auto border-line lg:w-1/2 lg:border-x">
        <div data-lenis-content>
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-paper/95 px-3 backdrop-blur-md">
          <a href="#projects" className="flex h-9 w-9 shrink-0 items-center justify-center text-ink lg:hidden" aria-label={profile.name}>
            <LogoMark className="h-8 w-8" />
          </a>
          <span className="hidden lg:inline-flex">
            <Avatar className="h-9 w-9" />
          </span>
          <h1 className="min-w-0 flex-1 text-xl font-semibold tracking-[-0.02em] max-lg:text-center">{titles[view]}</h1>
          <span className="lg:hidden">
            <ThemeButton icon />
          </span>
        </header>
        {view === "projects" ? <ProjectFeed /> : null}
        {view === "experience" ? <ExperienceFeed /> : null}
        {view === "about" ? <AboutFeed /> : null}
        {view === "contact" ? <ContactFeed /> : null}
        <div className="h-[calc(5.5rem+env(safe-area-inset-bottom))] lg:hidden" />
        </div>
      </section>

      <aside className="hidden h-dvh w-1/4 min-w-0 shrink-0 flex-col gap-4 overflow-y-auto px-4 py-3 lg:flex">
        <ProfileCard />
      </aside>

      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="grid grid-cols-4 px-2 pt-1">
          {views.map((item) => {
            const current = view === item;
            return (
              <li key={item}>
                <a
                  href={`#${item}`}
                  aria-current={current ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 py-1.5 text-[11px] ${
                    current ? "font-semibold text-ink" : "text-ink-soft"
                  }`}
                >
                  <span className={`flex h-8 w-14 items-center justify-center rounded-full ${current ? "bg-ink text-paper" : ""}`}>
                    <NavIcon view={item} current={current} />
                  </span>
                  {titles[item]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function NavIcon({ view, current }: { view: View; current: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={current ? 2.2 : 1.7} aria-hidden="true">
      <path d={navIcons[view]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navIcons: Record<View, string> = {
  projects: "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z",
  experience: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 7h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z",
  about: "M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12zM5.5 19.5a6.5 6.5 0 0 1 13 0",
  contact: "M4 6h16v12H4zM4 7l8 6 8-6",
};

function SideNav({ view }: { view: View }) {
  return (
    <nav aria-label="Sections">
      <ul>
        {views.map((item) => {
          const current = view === item;
          return (
            <li key={item}>
              <a
                href={`#${item}`}
                aria-current={current ? "page" : undefined}
                className={`flex items-center gap-4 rounded-full px-3 py-3 text-xl hover:bg-ink/5 ${
                  current ? "font-semibold text-ink" : "text-ink"
                }`}
              >
                <NavIcon view={item} current={current} />
                {titles[item]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Reveal({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const root = el.closest("section");
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("is-in");
        seen.disconnect();
      },
      { root, threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal" style={{ ["--reveal-delay" as string]: `${Math.min(index, 5) * 80}ms` }}>
      {children}
    </div>
  );
}

function Avatar({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <img
      src="/kehinde.jpg"
      alt=""
      className={`inline-block shrink-0 rounded-full object-cover object-[center_22%] ${className}`}
    />
  );
}

function ProjectFeed() {
  const [open, setOpen] = useState(false);
  const visible = open ? projects : projects.slice(0, 3);

  return (
    <>
      <ol>
      {visible.map((project, index) => (
        <li key={project.title} className="border-b border-line px-4 py-4">
          <Reveal index={index}>
          <div className="min-w-0">
              <p className="text-[15px] leading-5">
                <span className="font-semibold">{profile.name}</span>{" "}
                <span className="text-ink-soft">@Kenny-svg · {project.lane}</span>
              </p>
              <h2 className="mt-1 text-[15px] font-semibold leading-5">{project.title}</h2>
              <p className="mt-1 text-[15px] leading-6 text-ink">{project.summary}</p>
              <p className="mt-1 text-[13px] text-ink-soft">{project.stack}</p>
              <img
                src={project.image}
                alt={project.alt}
                className="mt-3 aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
              />
              <p className="mt-3 flex gap-5 text-[13px]">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-copper hover:underline"
                >
                  Live
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-soft hover:text-copper hover:underline"
                  >
                    GitHub
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </p>
          </div>
          </Reveal>
        </li>
      ))}
      </ol>
      {projects.length > 3 ? (
        <button
          type="button"
          onClick={(event) => {
            const section = event.currentTarget.closest("section");
            setOpen((current) => {
              if (current) section?.scrollTo({ top: 0 });
              return !current;
            });
          }}
          className="w-full border-b border-line px-4 py-4 text-center text-[15px] font-semibold text-copper hover:bg-ink/5"
        >
          {open ? "View less" : "View more"}
        </button>
      ) : null}
    </>
  );
}

function ExperienceFeed() {
  return (
    <ol>
      {experience.map((job, index) => (
        <li key={job.org} className="border-b border-line px-4 py-4">
          <Reveal index={index}>
          <p className="text-[13px] text-ink-soft">{job.dates}</p>
          <h2 className="mt-1 text-[15px] font-semibold">{job.role}</h2>
          <p className="text-[15px] text-ink-soft">
            {job.org} · {job.place}
          </p>
          {job.note ? <p className="mt-2 text-[15px] leading-6">{job.note}</p> : null}
          <ul className="mt-3 space-y-2 text-[15px] leading-6">
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {job.related ? (
            <div className="mt-4 border-l-2 border-copper pl-3">
              <h3 className="text-[15px] font-semibold">{job.related.org}</h3>
              <p className="text-[13px] text-ink-soft">
                {job.related.role} · {job.related.dates}
              </p>
              <p className="mt-1 text-[15px] leading-6 text-ink-soft">{job.related.detail}</p>
              <ul className="mt-2 space-y-2 text-[15px] leading-6">
                {job.related.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ) : null}
          </Reveal>
        </li>
      ))}
      <li className="border-b border-line px-4 py-4">
        <Reveal index={experience.length}>
        <h2 className="text-[15px] font-semibold">Independent protocols</h2>
        <ul className="mt-3 space-y-3">
          {protocols.map((protocol) => (
            <li key={protocol.title}>
              <a
                href={protocol.href}
                target="_blank"
                rel="noreferrer"
                className="text-[15px] font-semibold text-copper hover:underline"
              >
                {protocol.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="text-[15px] leading-6 text-ink-soft">{protocol.summary}</p>
            </li>
          ))}
        </ul>
        </Reveal>
      </li>
    </ol>
  );
}

function AboutFeed() {
  return (
    <div className="px-4 py-4">
      <Reveal>
      <h2 className="font-serif text-2xl tracking-[-0.03em]">{profile.name}</h2>
      <p className="mt-1 text-[15px] text-ink-soft">{profile.role}</p>
      <p className="mt-3 text-[15px] leading-6">{profile.about}</p>
      </Reveal>
      <div className="mt-6 space-y-4">
        {practice.map((group, index) => (
          <Reveal key={group.title} index={index + 1}>
          <div>
            <h3 className="text-[13px] font-semibold text-ink-soft">{skillLabels[index]}</h3>
            <p className="mt-1 text-[15px] leading-6">{group.items.join(", ")}</p>
          </div>
          </Reveal>
        ))}
      </div>
      <Reveal index={4}>
      <h3 className="mt-6 text-[13px] font-semibold text-ink-soft">School</h3>
      <ul className="mt-2 space-y-3">
        {education.map((item) => (
          <li key={item.title}>
            <p className="text-[15px] font-semibold">{item.title}</p>
            <p className="text-[15px] text-ink-soft">
              {item.place} · {item.dates}
            </p>
          </li>
        ))}
      </ul>
      </Reveal>
      <Reveal index={5}>
      <h3 className="mt-6 text-[13px] font-semibold text-ink-soft">Certificates</h3>
      <ul className="mt-2 space-y-2">
        {certifications.map((item) => (
          <li key={item} className="text-[15px] leading-6">
            {item}
          </li>
        ))}
      </ul>
      </Reveal>
    </div>
  );
}

function ContactFeed() {
  return (
    <div className="px-4 py-4">
      <Reveal>
        <ProfileCard />
      </Reveal>
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="rounded-2xl border border-line px-3 py-3">
      <Avatar className="h-10 w-10" />
      <h2 className="mt-2 font-serif text-lg tracking-[-0.03em]">{profile.name}</h2>
      <p className="text-[14px] text-ink-soft">@Kenny-svg</p>
      <p className="mt-2 text-[14px] leading-5">
        Frontend engineer. I build interfaces in React, TypeScript, and Vue.
      </p>
      <ul className="mt-2 space-y-1 text-[14px]">
        <li>
          <a href={`mailto:${profile.email}`} className="text-copper hover:underline">
            {profile.email}
          </a>
        </li>
        <li>
          <a href={profile.phoneHref} className="hover:underline">
            {profile.phone}
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:underline">
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={profile.cv} download="Kehinde-Fagbenro-CV.pdf" className="hover:underline">
            Download CV
          </a>
        </li>
      </ul>
    </div>
  );
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("themechange", onStoreChange);
  return () => window.removeEventListener("themechange", onStoreChange);
}

function ThemeButton({ icon = false }: { icon?: boolean }) {
  const theme = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme === "web3" ? "web3" : "web2"),
    () => "web2",
  );
  const label = theme === "web2" ? "Night" : "Day";

  return (
    <button
      type="button"
      aria-label={label}
      className={
        icon
          ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-ink/5"
          : "shrink-0 rounded-full px-2 py-1 text-[13px] text-ink-soft hover:bg-ink/5 hover:text-ink"
      }
      onClick={() => {
        const next = theme === "web2" ? "web3" : "web2";
        document.documentElement.dataset.theme = next;
        localStorage.setItem("kenhub-theme", next);
        window.dispatchEvent(new Event("themechange"));
      }}
    >
      {icon ? <ThemeIcon night={theme === "web2"} /> : label}
    </button>
  );
}

function ThemeIcon({ night }: { night: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {night ? (
        <path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5z" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
