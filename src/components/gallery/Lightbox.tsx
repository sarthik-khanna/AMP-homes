"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useFocusTrap } from "@/components/ui/useFocusTrap";

export interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

interface LightboxProps {
  images: ReadonlyArray<LightboxImage>;
  index: number | null;
  onChange: (index: number | null) => void;
}

export function Lightbox({ images, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const count = images.length;

  // Latest values in refs so the keyboard effect only re-runs when opening/closing.
  const latest = useRef({ index, count, onChange });
  useEffect(() => {
    latest.current = { index, count, onChange };
  });

  const step = useCallback((delta: number) => {
    const { index: i, count: n, onChange: change } = latest.current;
    if (i === null) return;
    change((i + delta + n) % n);
  }, []);

  useFocusTrap(dialogRef, open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") latest.current.onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const image = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 text-bone backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => onChange(null)}
        >
          <div className="container-luxe flex h-20 shrink-0 items-center justify-between text-sm" onClick={(e) => e.stopPropagation()}>
            <span className="tabular-nums text-bone/60">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChange(null)}
              aria-label="Close image viewer"
              className="grid size-12 place-items-center rounded-full border border-bone/20 transition-colors hover:bg-bone hover:text-ink"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <motion.figure
                key={image.src + index}
                className="flex max-h-full flex-col items-center"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="90vw"
                  loading="eager"
                  className="h-auto max-h-[72svh] w-auto max-w-full rounded-xl object-contain sm:min-w-[min(60vw,44rem)]"
                />
                {image.caption && <figcaption className="mt-4 text-sm text-bone/70">{image.caption}</figcaption>}
              </motion.figure>
            </AnimatePresence>

            {count > 1 && (
              <>
                <NavButton side="left" onClick={() => step(-1)} />
                <NavButton side="right" onClick={() => step(1)} />
              </>
            )}
          </div>
          <div className="h-16 shrink-0" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous image" : "Next image"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-bone/20 bg-ink/50 transition-colors hover:bg-bone hover:text-ink ${
        side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
