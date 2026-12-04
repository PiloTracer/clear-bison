"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useLocale } from "@/i18n/LocaleProvider";

export function SiteNav() {
  const { t } = useLocale();
  const path = usePathname();

  return (
    <header className="site-nav">
      <a className="skip-link" href="#content">{t.nav.skip}</a>
      <div className="shell site-nav__inner">
        <a className="brand-link" href="/" aria-label={t.nav.home}>
          <Image src="/mark.png" alt="" width={31} height={34} unoptimized />
          <span>ClearBison</span>
        </a>
        <nav className="nav-links" aria-label={t.nav.primaryAria}>
          <a href="/#product">{t.nav.product}</a>
          <a href="/#stress-test">{t.nav.stress}</a>
          <a href="/#options">{t.nav.options}</a>
          <a href="/news" aria-current={path === "/news" ? "page" : undefined}>{t.nav.news}</a>
        </nav>
        <div className="site-nav__actions">
          <LanguageSwitch />
          <a className="btn btn-secondary site-nav__cta" href="/?option=scan-fix#contact">
            {t.nav.talk}<Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
