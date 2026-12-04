"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import type { Photo } from "@/content/gallery";
import { cn } from "@/lib/utils";

interface PhotoGalleryProps {
  photos: Photo[];
  categories: readonly string[];
  /** How many photos to show before "Show all". */
  initialCount?: number;
  label: string;
}

/**
 * Filterable masonry gallery with an accessible lightbox built on <dialog>
 * (focus trapping, Esc to close and inert background come from the platform).
 */
export function PhotoGallery({ photos, categories, initialCount = 12, label }: PhotoGalleryProps) {
  const [filter, setFilter] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const tabsId = useId();

  const filtered = useMemo(
    () => (filter === "All" ? photos : photos.filter((p) => p.category === filter)),
    [photos, filter],
  );
  const visible = expanded ? filtered : filtered.slice(0, initialCount);
  const current = active === null ? null : filtered[active];

  const open = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(index);
  };

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  }, [active]);

  // Close the lightbox if Next hides this route with <Activity>.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  // Basic swipe support on touch screens.
  const touchX = useRef<number | null>(null);

  const filters = ["All", ...categories];

  return (
    <div>
      <div role="group" aria-label={`Filter ${label}`} id={tabsId} className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => {
          const count = f === "All" ? photos.length : photos.filter((p) => p.category === f).length;
          const selected = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(f);
                setExpanded(false);
              }}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 text-[15px] font-medium transition-colors",
                selected
                  ? "border-gulf-900 bg-gulf-900 text-white"
                  : "border-line bg-white text-ink-muted hover:border-gulf-700 hover:text-ink",
              )}
            >
              {f} <span className={cn("ml-1 tabular-nums", selected ? "text-white/70" : "text-ink-muted/70")}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-6 [&>li]:break-inside-avoid">
        {visible.map((p, i) => (
          <li key={p.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="group relative block w-full overflow-hidden rounded-md bg-tide-100"
                aria-label={`View larger: ${p.caption}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full bg-gulf-950/60 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="expand" className="size-4" />
                </span>
              </button>
              <figcaption className="print-label mt-2.5">{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {filtered.length > initialCount && (
        <div className="mt-4 flex justify-center">
          <button type="button" className="btn-outline" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? "Show fewer" : `Show all ${filtered.length} photos`}
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={close}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          if (start != null && end != null && Math.abs(end - start) > 50) step(end < start ? 1 : -1);
          touchX.current = null;
        }}
        aria-label={current ? current.caption : "Photo viewer"}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-gulf-950/97 p-0 text-white backdrop:bg-gulf-950/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-[14px] text-tide-200 tabular-nums">
                {(active ?? 0) + 1} / {filtered.length}
              </p>
              <button type="button" onClick={close} className="rounded-full p-2.5 hover:bg-white/10" aria-label="Close viewer" autoFocus>
                <Icon name="close" className="size-6" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute top-1/2 left-2 hidden -translate-y-1/2 rounded-full bg-gulf-950/50 p-3 hover:bg-gulf-950/80 sm:block"
                aria-label="Previous photo"
              >
                <Icon name="left" className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute top-1/2 right-2 hidden -translate-y-1/2 rounded-full bg-gulf-950/50 p-3 hover:bg-gulf-950/80 sm:block"
                aria-label="Next photo"
              >
                <Icon name="right" className="size-6" />
              </button>
            </div>
            <p className="print-label justify-center px-4 py-4 text-tide-200">{current.caption}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
