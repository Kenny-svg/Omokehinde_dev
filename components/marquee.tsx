import { marquee } from "@/lib/content";

export function Marquee() {
  const line = [...marquee, ...marquee];

  return (
    <div className="marquee-band overflow-hidden border-y border-line py-4">
      <div className="marquee-track gap-10">
        {line.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="px-2 text-[11px] uppercase tracking-[0.22em] text-ink-soft"
          >
            {item}
            <span className="ml-10 text-copper" aria-hidden>
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
