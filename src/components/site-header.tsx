"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";
import { nav, site, smsHref } from "@/content/site";
import { cn } from "@/lib/utils";

/** Routes that open with a full-bleed photo: the header starts transparent there. */
const HERO_ROUTES = new Set(["/", "/real-estate", "/portraits", "/about", "/contact"]);

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes (adjusting state during render, per React docs).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const overPhoto = HERO_ROUTES.has(pathname) && !scrolled && !open;
  const bookHref = pathname.startsWith("/portraits") ? "/portraits#inquire" : "/real-estate#book";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        overPhoto
          ? "bg-gradient-to-b from-gulf-950/55 to-transparent"
          : "bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, home`} className="shrink-0">
          <Logo inverted={overPhoto} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors",
                  overPhoto ? "text-white/90 hover:text-white" : "text-ink-muted hover:text-ink",
                  active && (overPhoto ? "text-white underline underline-offset-8" : "text-ink underline underline-offset-8"),
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href={bookHref} className="btn-primary ml-3 min-h-11 px-5 text-[15px]">
            Book a shoot
          </Link>
        </nav>

        <button
          type="button"
          className={cn("-mr-2 rounded-full p-2.5 md:hidden", overPhoto ? "text-white" : "text-ink")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white md:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex flex-col py-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="border-b border-line py-4 font-display text-2xl text-ink aria-[current=page]:text-rose-700"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 grid gap-3">
            <Link href={bookHref} className="btn-primary">
              Book a shoot
            </Link>
            <a href={smsHref} className="btn-outline">
              <Icon name="message" /> Text {site.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
