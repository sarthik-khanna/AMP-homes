"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxBandProps {
  image: string;
  alt: string;
  children: ReactNode;
}

/** Full-bleed image band whose photo drifts slower than the page for depth. */
export function ParallaxBand({ image, alt, children }: ParallaxBandProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-bone">
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <Image src={image} alt={alt} fill sizes="100vw" className="object-cover opacity-50" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/20" />
      <div className="container-luxe py-32 lg:py-48">{children}</div>
    </section>
  );
}
