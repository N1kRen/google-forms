import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection, ContactSection, ConversionSection, FaqSection, HeroSection, ServicesSection } from "@/components/site/Sections";
import { getContent } from "@/content/site";
import { isLocale, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale);
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const content = getContent(locale);

  return (
    <>
      <HeroSection locale={locale} content={content} />
      <ServicesSection content={content} />
      <AboutSection content={content} />
      <ConversionSection locale={locale} content={content} />
      <ContactSection locale={locale} content={content} />
      <FaqSection content={content} />
    </>
  );
}
