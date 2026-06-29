"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { localeLabels, localizedPath, locales, type Locale } from "@/i18n/config";
import type { SiteContent } from "@/content/site";

type CardNavProps = {
  locale: Locale;
  content: SiteContent;
};

export default function CardNav({ locale, content }: CardNavProps) {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const cards = [
    {
      label: content.services.eyebrow,
      bgColor: "#e5f8ff",
      textColor: "#083344",
      links: content.nav.slice(0, 2).map((item) => ({ ...item, href: localizedPath(locale, item.href) })),
    },
    {
      label: content.common.language,
      bgColor: "#f8fafc",
      textColor: "#0f172a",
      links: locales.map((item) => ({ label: localeLabels[item], href: localizedPath(item), ariaLabel: item })),
    },
    {
      label: content.common.appointment,
      bgColor: "#083344",
      textColor: "#ffffff",
      links: [{ label: content.conversion.cta, href: localizedPath(locale, "/contact") }],
    },
  ];

  const calculateHeight = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return 292;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile) return 260;

    const contentElement = nav.querySelector(".card-nav-content") as HTMLElement | null;
    if (!contentElement) return 292;

    const previous = {
      visibility: contentElement.style.visibility,
      pointerEvents: contentElement.style.pointerEvents,
      position: contentElement.style.position,
      height: contentElement.style.height,
    };

    contentElement.style.visibility = "visible";
    contentElement.style.pointerEvents = "auto";
    contentElement.style.position = "static";
    contentElement.style.height = "auto";
    const height = 60 + contentElement.scrollHeight + 16;
    Object.assign(contentElement.style, previous);
    return height;
  }, []);

  const createTimeline = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return null;

    gsap.set(nav, { height: 60, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 36, opacity: 0 });

    const timeline = gsap.timeline({ paused: true });
    timeline.to(nav, { height: calculateHeight, duration: 0.34, ease: "power3.out" });
    timeline.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.34, ease: "power3.out", stagger: 0.06 }, "-=0.08");
    return timeline;
  }, [calculateHeight]);

  useLayoutEffect(() => {
    const timeline = createTimeline();
    timelineRef.current = timeline;
    return () => {
      timeline?.kill();
      timelineRef.current = null;
    };
  }, [createTimeline, locale]);

  const toggleMenu = () => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      timeline.play(0);
      return;
    }

    setIsHamburgerOpen(false);
    timeline.eventCallback("onReverseComplete", () => setIsExpanded(false));
    timeline.reverse();
  };

  return (
    <div className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 md:top-6">
      <nav
        ref={navRef}
        className="relative block h-[60px] overflow-hidden rounded-[8px] border border-cyan-950/10 bg-white/92 shadow-[0_18px_60px_rgba(8,47,73,0.12)] backdrop-blur-xl"
        aria-label="Primary navigation"
      >
        <div className="absolute inset-x-0 top-0 z-10 flex h-[60px] items-center justify-between px-3">
          <button
            type="button"
            onClick={toggleMenu}
            className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[8px] text-cyan-950 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            aria-expanded={isExpanded}
          >
            <span className={`h-0.5 w-7 bg-current transition-transform ${isHamburgerOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-7 bg-current transition-transform ${isHamburgerOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>

          <Link href={localizedPath(locale)} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold text-cyan-950">
            {content.common.clinicName}
          </Link>

          <Link
            href={localizedPath(locale, "/contact")}
            className="hidden h-11 cursor-pointer items-center rounded-[8px] bg-cyan-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-200 md:inline-flex"
          >
            {content.common.appointment}
          </Link>
        </div>

        <div
          className={`card-nav-content absolute inset-x-0 bottom-0 top-[60px] z-0 flex flex-col gap-2 p-2 md:flex-row ${
            isExpanded ? "visible pointer-events-auto" : "invisible pointer-events-none"
          }`}
          aria-hidden={!isExpanded}
        >
          {cards.map((item, index) => (
            <div
              key={item.label}
              ref={(element) => {
                if (element) cardsRef.current[index] = element;
              }}
              className="flex min-h-[96px] flex-1 flex-col rounded-[8px] p-4"
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <p className="text-lg font-semibold">{item.label}</p>
              <div className="mt-auto flex flex-col gap-1.5">
                {item.links.map((link) => (
                  <Link
                    key={`${item.label}-${link.href}-${link.label}`}
                    href={link.href}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
