import clsx from "clsx";

interface MarqueeProps {
  items: ReadonlyArray<string>;
  tone?: "dark" | "light";
}

/** Infinite, CSS-only ticker. Content is duplicated once so the loop is seamless. */
export function Marquee({ items, tone = "light" }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap px-8 font-display text-3xl sm:text-5xl">
          {item}
          <span aria-hidden className="ml-16 inline-block size-2 rotate-45 bg-bronze" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={clsx(
        "overflow-hidden border-y py-7",
        tone === "light" ? "border-ink/10 bg-bone text-ink" : "border-bone/10 bg-ink text-bone",
      )}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
