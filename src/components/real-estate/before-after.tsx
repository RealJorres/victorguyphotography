"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { Photo } from "@/content/gallery";

/**
 * Before/after comparison. A native range input drives the split, so it works
 * with mouse, touch, keyboard (arrow keys) and screen readers out of the box.
 */
export function BeforeAfter({ label, before, after }: { label: string; before: Photo; after: Photo }) {
  const [split, setSplit] = useState(50);
  const id = useId();

  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-tide-100 select-none">
        <Image src={after.src} alt={after.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image src={before.src} alt={before.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${split}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gulf-900 shadow-md">
            ‹›
          </span>
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-gulf-950/70 px-2.5 py-1 text-[13px] text-white">Before</span>
        <span className="absolute top-3 right-3 rounded-full bg-gulf-950/70 px-2.5 py-1 text-[13px] text-white">After</span>
        <label htmlFor={id} className="sr-only">
          Drag to compare before and after: {label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="print-label mt-2.5">{label}</figcaption>
    </figure>
  );
}
