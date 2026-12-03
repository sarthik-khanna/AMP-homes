"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { Expand, MapPin } from "lucide-react";
import { GALLERY, SUBURBS, type Suburb } from "@/lib/content";
import { Lightbox } from "@/components/gallery/Lightbox";

type Filter = "All" | Suburb;
const FILTERS: ReadonlyArray<Filter> = ["All", ...SUBURBS];

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () =>
      (filter === "All" ? GALLERY : GALLERY.filter((g) => g.suburb === filter)).map((g) => ({
        ...g,
        caption: `On site — ${g.suburb}`,
      })),
    [filter],
  );

  const countFor = (f: Filter) => (f === "All" ? GALLERY.length : GALLERY.filter((g) => g.suburb === f).length);

  return (
    <>
      <div role="group" aria-label="Filter projects by suburb" className="mb-12 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={clsx(
              "rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
              filter === f ? "border-ink bg-ink text-bone" : "border-ink/15 hover:border-ink",
            )}
          >
            {f}
            <span className="ml-2 tabular-nums opacity-50">{countFor(f)}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.li
              layout
              key={item.src}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[11/9] w-full overflow-hidden rounded-2xl bg-stone text-left"
                aria-label={`Open photo: ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-5 bottom-5 flex items-end justify-between text-bone">
                  <span>
                    <span className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-bone/70">
                      <MapPin aria-hidden className="size-3" /> NSW
                    </span>
                    <span className="font-display text-2xl">{item.suburb}</span>
                  </span>
                  <span className="grid size-10 translate-y-2 place-items-center rounded-full bg-bone/90 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Expand aria-hidden className="size-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox images={items} index={open} onChange={setOpen} />
    </>
  );
}
