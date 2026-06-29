import CardNav from "@/components/site/CardNav";
import Footer from "@/components/site/Footer";
import QuickDock from "@/components/site/QuickDock";
import ClickSpark from "@/components/effects/ClickSpark";
import type { Locale } from "@/i18n/config";
import type { SiteContent } from "@/content/site";

export default function PageChrome({
  locale,
  content,
  children,
}: {
  locale: Locale;
  content: SiteContent;
  children: React.ReactNode;
}) {
  return (
    <ClickSpark>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-white focus:px-4 focus:py-3 focus:text-cyan-950 focus:ring-4 focus:ring-cyan-200"
      >
        Skip to content
      </a>
      <CardNav locale={locale} content={content} />
      <main id="main">{children}</main>
      <Footer locale={locale} content={content} />
      <QuickDock
        locale={locale}
        labels={{
          services: content.nav[0]?.label || "Services",
          contact: content.nav[2]?.label || "Contact",
          faq: content.nav[3]?.label || "FAQ",
          appointment: content.common.appointment,
        }}
      />
    </ClickSpark>
  );
}
