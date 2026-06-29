import { notFound } from "next/navigation";
import PageChrome from "@/components/site/PageChrome";
import { getContent } from "@/content/site";
import { isLocale, locales, type Locale } from "@/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const content = getContent(locale);

  return (
    <PageChrome locale={locale} content={content}>
      {children}
    </PageChrome>
  );
}
