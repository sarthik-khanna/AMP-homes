"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterProps {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  className?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Drag, click or use arrow keys to compare the "before" and "after" images. */
export function BeforeAfter({ before, after, className }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && moveTo(e.clientX);
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, (p: number) => number> = {
      ArrowLeft: (p) => p - 5,
      ArrowDown: (p) => p - 5,
      ArrowRight: (p) => p + 5,
      ArrowUp: (p) => p + 5,
      PageDown: (p) => p - 20,
      PageUp: (p) => p + 20,
      Home: () => 0,
      End: () => 100,
    };
    const fn = next[e.key];
    if (!fn) return;
    e.preventDefault();
    setPos((p) => clamp(fn(p)));
  };

  return (
    <div
      ref={ref}
      className={`relative aspect-square touch-pan-y select-none overflow-hidden rounded-3xl bg-stone sm:aspect-[5/4] ${className ?? ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" draggable={false} />
      </div>

      <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-bone backdrop-blur">
        Before
      </span>
      <span className="absolute right-5 top-5 rounded-full bg-bone/85 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink backdrop-blur">
        After
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-bone" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before image shown`}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-bone text-ink shadow-xl"
        >
          <MoveHorizontal aria-hidden className="size-5" />
        </div>
      </div>
    </div>
  );
}
