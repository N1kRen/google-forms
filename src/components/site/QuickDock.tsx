"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue, type SpringOptions } from "motion/react";
import { CalendarDays, HelpCircle, MapPin, Stethoscope } from "lucide-react";
import { useRouter } from "next/navigation";
import { Children, cloneElement, isValidElement, useEffect, useMemo, useRef, useState } from "react";
import { localizedPath, type Locale } from "@/i18n/config";

type DockItemData = {
  icon: React.ReactNode;
  label: string;
  href: string;
};

type DockItemProps = {
  children: React.ReactNode;
  onClick: () => void;
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  distance: number;
  baseItemSize: number;
  magnification: number;
  label: string;
};

function DockItem({ children, onClick, mouseX, spring, distance, magnification, baseItemSize, label }: DockItemProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const isHovered = useMotionValue(0);
  const mouseDistance = useTransform(mouseX, (value) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return value - rect.x - baseItemSize / 2;
  });
  const targetSize = useTransform(mouseDistance, [-distance, 0, distance], [baseItemSize, magnification, baseItemSize]);
  const size = useSpring(targetSize, spring);

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ width: size, height: size }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      className="relative inline-flex cursor-pointer items-center justify-center rounded-full border border-cyan-900/10 bg-white text-cyan-950 shadow-lg shadow-cyan-950/10 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
      aria-label={label}
    >
      {Children.map(children, (child) =>
        Children.count(children) && isValidElement(child)
          ? cloneElement(child as React.ReactElement<{ isHovered?: MotionValue<number> }>, { isHovered })
          : child,
      )}
    </motion.button>
  );
}

function DockLabel({ children, isHovered }: { children: React.ReactNode; isHovered?: MotionValue<number> }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) return;
    const unsubscribe = isHovered.on("change", (value) => setVisible(value === 1));
    return () => unsubscribe();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.span
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.16 }}
          className="absolute -top-7 left-1/2 w-max -translate-x-1/2 rounded-[6px] bg-cyan-950 px-2 py-1 text-xs font-medium text-white"
          role="tooltip"
        >
          {children}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function DockIcon({ children }: { children: React.ReactNode; isHovered?: MotionValue<number> }) {
  return <span className="flex items-center justify-center">{children}</span>;
}

export default function QuickDock({ locale, labels }: { locale: Locale; labels: { services: string; contact: string; faq: string; appointment: string } }) {
  const router = useRouter();
  const mouseX = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);
  const spring = { mass: 0.1, stiffness: 150, damping: 12 };
  const maxHeight = useMemo(() => 112, []);
  const heightRow = useTransform(isHovered, [0, 1], [64, maxHeight]);
  const height = useSpring(heightRow, spring);
  const items: DockItemData[] = [
    { icon: <Stethoscope size={21} />, label: labels.services, href: localizedPath(locale, "/services") },
    { icon: <CalendarDays size={21} />, label: labels.appointment, href: localizedPath(locale, "/contact") },
    { icon: <MapPin size={21} />, label: labels.contact, href: localizedPath(locale, "/contact") },
    { icon: <HelpCircle size={21} />, label: labels.faq, href: localizedPath(locale, "/faq") },
  ];

  return (
    <motion.div style={{ height }} className="pointer-events-none fixed inset-x-0 bottom-3 z-40 hidden items-end justify-center md:flex">
      <motion.div
        onMouseMove={({ pageX }) => {
          isHovered.set(1);
          mouseX.set(pageX);
        }}
        onMouseLeave={() => {
          isHovered.set(0);
          mouseX.set(Infinity);
        }}
        className="pointer-events-auto flex items-end gap-3 rounded-[8px] border border-cyan-950/10 bg-white/86 px-4 pb-2 pt-3 shadow-[0_18px_60px_rgba(8,47,73,0.16)] backdrop-blur-xl"
        role="toolbar"
        aria-label="Quick navigation"
      >
        {items.map((item) => (
          <DockItem
            key={`${item.href}-${item.label}`}
            onClick={() => router.push(item.href)}
            mouseX={mouseX}
            spring={spring}
            distance={170}
            magnification={66}
            baseItemSize={48}
            label={item.label}
          >
            <DockIcon>{item.icon}</DockIcon>
            <DockLabel>{item.label}</DockLabel>
          </DockItem>
        ))}
      </motion.div>
    </motion.div>
  );
}
