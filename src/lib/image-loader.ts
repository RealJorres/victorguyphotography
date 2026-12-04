"use client";

/**
 * next/image loader for the Squarespace CDN.
 *
 * Squarespace resizes on the fly via `?format=<width>w` for a fixed set of widths.
 * We round the requested width up to the nearest supported size.
 *
 * When the photos move to another CDN (Cloudinary, imgix, Vercel Blob…), only this
 * file changes. Local files under /public are returned untouched.
 */
const SQUARESPACE_WIDTHS = [100, 300, 500, 750, 1000, 1500, 2500] as const;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://images.squarespace-cdn.com/")) return src;

  const target = SQUARESPACE_WIDTHS.find((w) => w >= width) ?? 2500;
  const url = new URL(src);
  url.searchParams.set("format", `${target}w`);
  return url.toString();
}
