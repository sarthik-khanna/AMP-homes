"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const SLIDES = [
  { src: "/images/homes/modern-gable.jpg", alt: "Double storey home with glazed gable, lit at dusk", label: "Double Storey" },
  { src: "/images/homes/double-classic.jpg", alt: "Classic rendered double storey home with balcony", label: "Custom Build" },
  { src: "/images/homes/double-dusk.jpg", alt: "Contemporary double storey home with balcony at dusk", label: "Duplex Living" },
  { src: "/images/homes/double-hamptons.jpg", alt: "Hamptons style weatherboard double storey home", label: "Hamptons Facade" },
] as const;

const INTERVAL_MS = 6000;
const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const playing = !reduce && !paused && !hovered;

  // A fresh timeout per slide, so a manual pick always gets a full interval.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, index]);

  const slide = SLIDES[index];

  return (
    <section className="relative isolate overflow-hidden bg-ink text-bone">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(165,128,75,0.18),transparent_55%)]" />

      <div className="container-luxe grid min-h-svh items-center gap-12 pb-16 pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-40">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="eyebrow mb-8 text-bronze-light"
          >
            Sydney custom home builders
          </motion.p>
          <h1 className="text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-[6.2rem] xl:text-[7rem]">
            {["We construct", "everything with"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.em
                className="block text-bronze-light"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.34, ease }}
              >
                passion.
              </motion.em>
            </span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease }}
          >
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/70">
              Turning vision to value. You want it, we construct it — custom single storey, double storey and duplex
              homes, knock down rebuilds and renovations across Sydney.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/contact" variant="light">
                Get a free quote
              </LinkButton>
              <LinkButton href="/gallery" variant="ghost-light">
                View our projects
              </LinkButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, clipPath: "inset(10% 10% 10% 10% round 1.5rem)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-[4/5]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(false);
          }}
          aria-roledescription="carousel"
          aria-label="Featured home designs"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={slide.src}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: "easeOut" } }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                preload={index === 0}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-bone/60">Home designs</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={slide.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="font-display text-3xl"
                >
                  {slide.label}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-1">
              {SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-pressed={i === index}
                  aria-label={`Show slide ${i + 1}: ${s.label}`}
                  onClick={() => setIndex(i)}
                  className="group grid h-8 w-9 place-items-center"
                >
                  <span className="relative block h-1 w-8 overflow-hidden rounded-full bg-bone/25 transition-colors group-hover:bg-bone/45">
                    {i === index && (
                      <motion.span
                        key={`${index}-${playing}`}
                        className="absolute inset-y-0 left-0 bg-bone"
                        initial={{ width: playing ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: playing ? INTERVAL_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
              {!reduce && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  className="ml-1 grid size-8 place-items-center rounded-full border border-bone/30 transition-colors hover:bg-bone hover:text-ink"
                >
                  {paused ? <Play aria-hidden className="size-3.5 fill-current" /> : <Pause aria-hidden className="size-3.5 fill-current" />}
                </button>
              )}
            </div>
          </div>

          <Link
            href="/services#house-and-land"
            className="absolute right-5 top-5 max-w-[14rem] rounded-2xl bg-bone/90 p-4 text-ink backdrop-blur transition-colors hover:bg-bone sm:right-7 sm:top-7"
          >
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-bronze">Now available</span>
            <span className="mt-1 block font-display text-xl leading-tight">Home &amp; land packages</span>
          </Link>
        </motion.div>
      </div>

      <a
        href="#intro"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-bone/50 transition-colors hover:text-bone lg:flex"
      >
        <ArrowDown aria-hidden className="size-3.5 animate-bounce" /> Scroll
      </a>
    </section>
  );
}
