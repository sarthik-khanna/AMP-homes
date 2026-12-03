"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { DESIGNS } from "@/lib/content";
import { LinkButton } from "@/components/ui/Button";

const TABS = [
  {
    key: "single",
    label: "Single Storey",
    href: "/single-story",
    text: "Effortless single-level living, customised to suit your land size, with an extensive range of floor plans, facades and colour schemes.",
  },
  {
    key: "double",
    label: "Double Storey",
    href: "/double-story",
    text: "Room to grow upstairs and down — contemporary, Hamptons and classic facades designed around the way your family lives.",
  },
  {
    key: "duplex",
    label: "Duplex",
    href: "/duplex",
    text: "Dual-living and investment builds that make the most of every inch of your block, from planning through to handover.",
  },
] as const;

export function DesignTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]["key"]>("double");
  const tab = TABS.find((t) => t.key === active) ?? TABS[0];
  const images = DESIGNS[active].slice(0, 3);

  return (
    <div>
      <div role="tablist" aria-label="Home design types" className="mb-10 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            id={`tab-${t.key}`}
            role="tab"
            type="button"
            aria-selected={active === t.key}
            aria-controls="design-panel"
            onClick={() => setActive(t.key)}
            className={clsx(
              "relative rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
              active === t.key ? "text-bone" : "text-bone/60 hover:text-bone",
            )}
          >
            {active === t.key && (
              <motion.span layoutId="design-tab-pill" className="absolute inset-0 -z-0 rounded-full bg-bronze" transition={{ type: "spring", bounce: 0.15, duration: 0.6 }} />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <div id="design-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:grid-rows-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:row-span-2 lg:aspect-auto">
              <Image src={images[0].src} alt={images[0].alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="relative hidden aspect-[16/10] overflow-hidden rounded-3xl lg:block">
              <Image src={images[1].src} alt={images[1].alt} fill sizes="35vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-bone/10 bg-ink-soft p-8">
              <div>
                <p className="font-display text-4xl">{tab.label}</p>
                <p className="mt-4 leading-relaxed text-bone/65">{tab.text}</p>
              </div>
              <LinkButton href={tab.href} variant="ghost-light" className="self-start">
                Explore designs
              </LinkButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
