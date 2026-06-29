import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/config";
import type { SiteContent } from "@/content/site";

export default function Footer({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <footer className="border-t border-cyan-950/10 bg-white px-5 py-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href={localizedPath(locale)} className="text-xl font-semibold text-cyan-950">
            {content.common.clinicName}
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">{content.common.trustLine}</p>
        </div>
        <address className="not-italic text-sm leading-7 text-slate-600">
          <p className="font-semibold text-cyan-950">{content.common.address}</p>
          <a className="block transition-colors hover:text-cyan-800" href={`tel:${content.common.phone.replaceAll(" ", "")}`}>
            {content.common.phone}
          </a>
          <a className="block transition-colors hover:text-cyan-800" href={`mailto:${content.common.email}`}>
            {content.common.email}
          </a>
        </address>
        <nav className="grid gap-2 text-sm" aria-label="Footer navigation">
          {content.nav.map((item) => (
            <Link key={item.href} href={localizedPath(locale, item.href)} className="text-slate-600 transition-colors hover:text-cyan-900">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
