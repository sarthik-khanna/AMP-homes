"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";
import { Expand } from "lucide-react";
import type { Design } from "@/lib/content";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Reveal } from "@/components/ui/Reveal";

interface DesignGridProps {
  designs: ReadonlyArray<Design>;
  label: string;
}

/** Editorial grid of home designs: every third card spans wide for rhythm. */
export function DesignGrid({ designs, label }: DesignGridProps) {
  const [open, setOpen] = useState<number | null>(null);
  const items = designs.map((d, i) => ({ ...d, caption: `${label} — Design ${String(i + 1).padStart(2, "0")}` }));

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-2 lg:gap-8">
        {items.map((item, i) => {
          const wide = i % 3 === 0;
          return (
            <li key={`${item.src}-${i}`} className={clsx(wide && "md:col-span-2")}>
              <Reveal delay={(i % 2) * 0.1}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View ${item.caption}`}
                  className="group block w-full text-left"
                >
                  <span
                    className={clsx(
                      "relative block overflow-hidden rounded-3xl bg-stone",
                      wide ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={wide ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                      className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-bone/90 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <Expand aria-hidden className="size-4" />
                    </span>
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-5">
                    <span className="font-display text-2xl sm:text-3xl">Design {String(i + 1).padStart(2, "0")}</span>
                    <span className="text-right text-sm text-ink/55">{item.alt}</span>
                  </span>
                </button>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Lightbox images={items} index={open} onChange={setOpen} />
    </>
  );
}
