"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/content";

/** Interactive index of services: hovering or focusing a row swaps the feature image. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl bg-stone">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={current.image} alt="" fill sizes="40vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-bone">
            <p className="text-xs uppercase tracking-[0.24em] text-bone/60">
              {String(active + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
            </p>
            <p className="mt-2 max-w-sm text-lg leading-snug">{current.summary}</p>
          </div>
        </div>
      </div>

      <ul className="border-t border-ink/10">
        {SERVICES.map((service, i) => (
          <li key={service.slug} className="border-b border-ink/10">
            <Link
              href={`/services#${service.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 py-6 sm:py-7"
            >
              <span
                className={clsx(
                  "text-xs tabular-nums tracking-[0.2em] transition-colors",
                  active === i ? "text-bronze" : "text-ink/40",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span
                  className={clsx(
                    "block font-display text-3xl transition-transform duration-500 ease-luxe sm:text-4xl lg:text-[2.75rem]",
                    active === i && "lg:translate-x-3",
                  )}
                >
                  {service.title}
                </span>
                <span className="mt-1 block text-sm text-ink/55 lg:hidden">{service.summary}</span>
              </span>
              <span
                className={clsx(
                  "grid size-12 place-items-center rounded-full border transition-all duration-500 ease-luxe",
                  active === i ? "border-ink bg-ink text-bone" : "border-ink/15 text-ink",
                )}
              >
                <ArrowUpRight aria-hidden className="size-5 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
