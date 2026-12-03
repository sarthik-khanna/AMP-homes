"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

interface VideoEmbedProps {
  id: string;
  title: string;
  poster: string;
}

/**
 * Lightweight YouTube facade: shows a local poster and only loads the
 * privacy-enhanced player after the visitor chooses to play.
 */
export function VideoEmbed({ id, title, poster }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover opacity-70 transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/10" />
          <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 ease-luxe group-hover:scale-110 sm:size-28">
            <span className="absolute inset-0 animate-ping rounded-full bg-bone/40 [animation-duration:2.4s]" />
            <Play aria-hidden className="relative ml-1 size-7 fill-current" />
          </span>
          <span className="absolute bottom-6 left-6 text-left text-bone sm:bottom-8 sm:left-8">
            <span className="block text-xs uppercase tracking-[0.24em] text-bone/60">Watch</span>
            <span className="font-display text-2xl sm:text-3xl">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
