import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection, FaqSection } from "@/components/site/Sections";
import { getContent } from "@/content/site";
import { isLocale, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const content = getContent(locale);
  return pageMetadata(locale, "/faq", content.pages.faqTitle, content.faq.lead);
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const content = getContent(locale);

  return (
    <>
      <section className="bg-[#f7fcff] px-5 pb-8 pt-32">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-5xl font-semibold text-cyan-950 md:text-7xl">{content.pages.faqTitle}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{content.faq.lead}</p>
        </div>
      </section>
      <FaqSection content={content} />
      <ContactSection locale={locale} content={content} />
    </>
  );
}
