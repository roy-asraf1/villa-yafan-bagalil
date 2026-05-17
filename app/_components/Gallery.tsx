"use client";
import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i)}
            className="relative aspect-[4/3] overflow-hidden rounded-lg group bg-zinc-100"
          >
            <Image
              src={src}
              alt={`${alt} ${i + 1}`}
              fill
              sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      {open !== null && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative w-full max-w-5xl aspect-[4/3]">
            <Image src={images[open]} alt={`${alt} ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}
            className="absolute start-4 top-1/2 -translate-y-1/2 text-white text-3xl bg-black/40 hover:bg-black/70 w-12 h-12 rounded-full"
            aria-label="prev"
          >‹</button>
          <button
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}
            className="absolute end-4 top-1/2 -translate-y-1/2 text-white text-3xl bg-black/40 hover:bg-black/70 w-12 h-12 rounded-full"
            aria-label="next"
          >›</button>
          <button
            onClick={() => setOpen(null)}
            className="absolute top-4 end-4 text-white text-2xl bg-black/40 hover:bg-black/70 w-10 h-10 rounded-full"
            aria-label="close"
          >✕</button>
        </div>
      )}
    </>
  );
}
