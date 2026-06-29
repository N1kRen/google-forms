"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { SiteContent } from "@/content/site";
import { localeLabels, localizedPath, locales, type Locale } from "@/i18n/config";

type CardNavProps = {
  locale: Locale;
  content: SiteContent;
};

function localeHref(targetLocale: Locale, pathname: string | null) {
  if (!pathname) return localizedPath(targetLocale);

  const parts = pathname.split("/").filter(Boolean);
  const [, ...rest] = parts;
  const suffix = rest.length ? `/${rest.join("/")}` : "";

  return `/${targetLocale}${suffix}`;
}

export default function CardNav({ locale, content }: CardNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navItems = content.nav.map((item) => ({
    ...item,
    href: localizedPath(locale, item.href),
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-950/10 bg-white/94 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-20 md:px-6" aria-label="Primary navigation">
        <Link href={localizedPath(locale)} className="flex min-w-0 items-center gap-3 focus:outline-none focus:ring-4 focus:ring-cyan-200">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-cyan-950 text-sm font-semibold text-white">ND</span>
          <span className="truncate text-base font-semibold text-cyan-950 md:text-lg">{content.common.clinicName}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-cyan-50 hover:text-cyan-950 focus:outline-none focus:ring-4 focus:ring-cyan-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center rounded-[8px] border border-cyan-950/10 bg-slate-50 p-1" aria-label={content.common.language}>
            {locales.map((item) => (
              <Link
                key={item}
                href={localeHref(item, pathname)}
                className={`min-w-9 rounded-[6px] px-2 py-1.5 text-center text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-200 ${
                  item === locale ? "bg-white text-cyan-950 shadow-sm" : "text-slate-500 hover:text-cyan-950"
                }`}
                aria-current={item === locale ? "page" : undefined}
              >
                {localeLabels[item]}
              </Link>
            ))}
          </div>
          <Link
            href={localizedPath(locale, "/contact")}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[8px] bg-cyan-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-200"
          >
            {content.common.appointment}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[8px] border border-cyan-950/10 bg-white text-cyan-950 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`border-t border-cyan-950/10 bg-white px-4 py-4 shadow-[0_18px_50px_rgba(8,47,73,0.10)] lg:hidden ${open ? "block" : "hidden"}`}
      >
        <div className="mx-auto grid max-w-7xl gap-4">
          <div className="grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-[8px] px-3 text-base font-semibold text-cyan-950 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-cyan-950/10 pt-4">
            <div className="flex flex-wrap gap-2" aria-label={content.common.language}>
              {locales.map((item) => (
                <Link
                  key={item}
                  href={localeHref(item, pathname)}
                  onClick={() => setOpen(false)}
                  className={`min-h-10 min-w-11 rounded-[8px] border px-3 py-2 text-center text-sm font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-cyan-200 ${
                    item === locale ? "border-cyan-950 bg-cyan-950 text-white" : "border-cyan-950/10 bg-white text-cyan-950 hover:bg-cyan-50"
                  }`}
                >
                  {localeLabels[item]}
                </Link>
              ))}
            </div>
            <Link
              href={localizedPath(locale, "/contact")}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[8px] bg-cyan-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-200"
            >
              {content.common.appointment}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
