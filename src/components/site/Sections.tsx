import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import LightRays from "@/components/effects/LightRays";
import LeadForm from "@/components/forms/LeadForm";
import type { SiteContent } from "@/content/site";
import { getServiceOptions } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";

export function HeroSection({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <section className="relative overflow-hidden border-b border-cyan-950/10 bg-[linear-gradient(180deg,#eefbff_0%,#f8fdff_52%,#ffffff_100%)] px-5 pb-16 pt-24 md:pb-24 md:pt-32">
      <LightRays className="hidden opacity-55 md:block" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,145,178,0.08)_0%,rgba(255,255,255,0)_48%,rgba(5,150,105,0.06)_100%)]" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 md:text-sm">{content.hero.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] text-cyan-950 sm:text-5xl md:text-6xl xl:text-7xl">
            {content.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{content.hero.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={localizedPath(locale, "/contact")}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[8px] bg-cyan-950 px-5 text-base font-semibold text-white shadow-[0_12px_30px_rgba(8,47,73,0.20)] transition-colors hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-200"
            >
              {content.hero.primaryCta}
            </Link>
            <Link
              href={localizedPath(locale, "/services")}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[8px] border border-cyan-950/15 bg-white/80 px-5 text-base font-semibold text-cyan-950 transition-colors hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200"
            >
              {content.hero.secondaryCta}
            </Link>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-2 rounded-[8px] border border-cyan-950/10 bg-white/70 p-3 backdrop-blur md:gap-3 md:p-4">
            {content.hero.stats.map((stat) => (
              <div key={stat.label} className="border-l border-cyan-950/15 pl-3 first:border-l-0 first:pl-0 md:pl-4">
                <dt className="text-2xl font-semibold text-cyan-950 md:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-slate-600 md:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-[340px] overflow-hidden rounded-[8px] border border-white/80 bg-white shadow-[0_26px_90px_rgba(8,47,73,0.14)] sm:min-h-[430px] md:min-h-[540px]">
          <Image
            src="/images/premium-dental-clinic-warsaw.png"
            alt="Jasny, nowoczesny gabinet stomatologiczny w Warszawie"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/22 via-transparent to-white/20" aria-hidden="true" />
          <div className="absolute bottom-4 left-4 right-4 rounded-[8px] border border-white/60 bg-white/90 p-4 backdrop-blur-md">
            <p className="text-sm font-semibold text-cyan-950">{content.common.trustLine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 md:text-sm">{content.services.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-cyan-950 md:text-5xl">{content.services.title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{content.services.lead}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {content.services.items.map((service) => (
            <article key={service.title} className="rounded-[8px] border border-cyan-950/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fdff_100%)] p-5 shadow-sm transition-colors hover:border-cyan-600/40 md:p-6">
              <div className="grid h-11 w-11 place-items-center rounded-[8px] bg-cyan-50 text-cyan-700">
                <Stethoscope size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-cyan-950 md:text-2xl">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.details.map((detail) => (
                  <li key={detail} className="rounded-[8px] bg-cyan-50 px-3 py-2 text-sm font-medium text-cyan-900">
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-[linear-gradient(180deg,#f7fcff_0%,#eefbff_100%)] px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 md:text-sm">{content.about.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-cyan-950 md:text-5xl">{content.about.title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{content.about.lead}</p>
        </div>
        <div className="grid gap-4">
          {content.about.points.map((point) => (
            <div key={point} className="flex gap-4 rounded-[8px] border border-cyan-950/10 bg-white/90 p-5 shadow-sm">
              <ShieldCheck className="mt-1 shrink-0 text-cyan-700" aria-hidden="true" />
              <p className="leading-7 text-slate-700">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConversionSection({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <section className="bg-[linear-gradient(135deg,#083344_0%,#0e7490_100%)] px-5 py-16 text-white md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <Sparkles className="text-cyan-200" aria-hidden="true" />
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">{content.conversion.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cyan-50/80">{content.conversion.lead}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {content.conversion.items.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 rounded-[8px] bg-white/10 px-3 py-2 text-sm font-medium">
                <Check size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={localizedPath(locale, "/contact")}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[8px] bg-white px-5 text-base font-semibold text-cyan-950 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
        >
          {content.conversion.cta}
        </Link>
      </div>
    </section>
  );
}

export function ContactSection({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 md:text-sm">{content.common.appointment}</p>
          <h2 className="mt-4 text-3xl font-semibold text-cyan-950 md:text-5xl">{content.form.title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{content.form.lead}</p>
          <address className="mt-8 rounded-[8px] border border-cyan-950/10 bg-cyan-50/70 p-5 not-italic leading-7 text-slate-700">
            <p className="font-semibold text-cyan-950">{content.common.address}</p>
            <a className="block transition-colors hover:text-cyan-900" href={`tel:${content.common.phone.replaceAll(" ", "")}`}>
              {content.common.phone}
            </a>
            <a className="block transition-colors hover:text-cyan-900" href={`mailto:${content.common.email}`}>
              {content.common.email}
            </a>
          </address>
        </div>
        <div className="rounded-[8px] border border-cyan-950/10 bg-white p-4 shadow-[0_18px_70px_rgba(8,47,73,0.10)] md:p-8">
          <LeadForm locale={locale} sourcePage={`/${locale}/contact`} content={content} services={getServiceOptions(locale)} />
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-[#f7fcff] px-5 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700 md:text-sm">{content.faq.eyebrow}</p>
        <h2 className="mt-4 text-3xl font-semibold text-cyan-950 md:text-5xl">{content.faq.title}</h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">{content.faq.lead}</p>
        <div className="mt-10 grid gap-4">
          {content.faq.items.map((item) => (
            <article key={item.question} className="rounded-[8px] border border-cyan-950/10 bg-white p-5">
              <h3 className="text-xl font-semibold text-cyan-950">{item.question}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
