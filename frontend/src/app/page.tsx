"use client";

import Image from "next/image";
import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconName } from "@/components/Icon";
import { ScanConsole } from "@/components/ScanConsole";
import { WorkspaceTour } from "@/components/WorkspaceTour";
import { useLocale } from "@/i18n/LocaleProvider";
import { SECURITY_OPTIONS } from "@/i18n/messages";

const SECURITY_ICONS: IconName[] = ["shield", "wrench", "check"];
const OPTION_ICONS = { "scan-fix": "wrench", "repo-scan": "file", "domain-scan": "globe", package: "terminal" } as const;
const LOAD_LEVELS = [18, 25, 36, 50, 68, 76, 78, 74, 82, 79, 75, 83, 78, 80, 75, 70, 52, 42, 28, 17];

function StressRunPreview() {
  const { t } = useLocale();

  return (
    <figure className="run-preview">
      <figcaption className="run-preview__head">
        <span><Icon name="terminal" size={18} /> {t.stress.previewTitle}</span>
        <span className="example-label">{t.stress.example}</span>
      </figcaption>
      <div className="run-preview__body">
        <div className="run-preview__label"><span className="legend-dot" />{t.stress.load}</div>
        <div className="run-chart" aria-hidden="true">
          {LOAD_LEVELS.map((level, index) => <span key={index} style={{ height: `${level}%` }} />)}
        </div>
        <div className="run-phases">
          {t.stress.phases.map((phase) => <span key={phase}>{phase}</span>)}
        </div>
        <div className="run-preview__label run-preview__label--browser"><span className="legend-dot" />{t.stress.browser}</div>
        <div className="run-browser" aria-hidden="true"><span /></div>
        <ul className="run-preview__artifacts">
          {t.stress.artifacts.map((artifact) => <li key={artifact}><Icon name="file" size={15} /> {artifact}</li>)}
        </ul>
      </div>
    </figure>
  );
}

function CustomerOutcome() {
  const { t } = useLocale();
  const { customer } = t.security;
  const [paused, setPaused] = useState(false);

  return (
    <aside className="customer-outcome" aria-labelledby="customer-outcome-title" data-paused={paused}>
      <div className="customer-outcome__lane">
        <div className="customer-outcome__runner">
          <span className="customer-outcome__mark" role="img" aria-label="CODE Development Group" />
          <div className="customer-outcome__copy">
            <h3 id="customer-outcome-title">{customer.label}</h3>
            <p>{customer.outcome}</p>
          </div>
        </div>
      </div>
      <button
        className="customer-outcome__toggle"
        type="button"
        aria-label={paused ? customer.play : customer.pause}
        title={paused ? customer.play : customer.pause}
        onClick={() => setPaused((value) => !value)}
      >
        <Icon name={paused ? "play" : "pause"} size={18} />
      </button>
    </aside>
  );
}

export default function HomePage() {
  const { t } = useLocale();

  return (
    <>
      <main id="content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__visual" aria-hidden="true" />
          <div className="shell hero__layout">
            <div className="hero__copy">
              <p className="eyebrow"><span />{t.hero.eyebrow}</p>
              <h1 id="hero-title">{t.hero.title} <strong>{t.hero.titleAccent}</strong></h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <div className="btn-row">
                <a className="btn btn-primary" href="/?option=scan-fix#contact">
                  {t.nav.talk}<Icon name="arrow" size={18} />
                </a>
                <a className="btn btn-secondary" href="#product">{t.hero.secondary}</a>
              </div>
            </div>
            <ScanConsole />
          </div>
          <ul id="trust" className="shell hero__assurances">
            {t.hero.assurances.map((assurance, index) => (
              <li key={assurance}><Icon name={SECURITY_ICONS[index]} size={18} />{assurance}</li>
            ))}
          </ul>
        </section>

        <section className="section security" id="product" aria-labelledby="security-title">
          <div className="shell">
            <header className="section-head" id="difference">
              <p className="eyebrow"><span />{t.security.kicker}</p>
              <h2 id="security-title">{t.security.title}</h2>
              <p className="section-lead">{t.security.lead}</p>
            </header>
            <div className="security__layout">
              <ol className="security__steps" id="path">
                {t.security.steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="feature-icon"><Icon name={SECURITY_ICONS[index]} size={22} /></span>
                    <div><h3>{step.title}</h3><p>{step.body}</p></div>
                  </li>
                ))}
              </ol>
              <WorkspaceTour />
            </div>
            <CustomerOutcome />
          </div>
        </section>

        <section className="section stress" id="stress-test" aria-labelledby="stress-title">
          <div className="shell">
            <div className="stress__layout">
              <div>
                <p className="stress__name">{t.stress.name}<span>{t.stress.status}</span></p>
                <h2 id="stress-title">{t.stress.title}</h2>
                <p className="section-lead">{t.stress.lead}</p>
                <ul className="stress__benefits">
                  {t.stress.benefits.map((benefit) => <li key={benefit}><Icon name="check" size={18} />{benefit}</li>)}
                </ul>
                <a className="btn btn-secondary" href="/?option=stress-test#contact">
                  {t.stress.cta}<Icon name="arrow" size={17} />
                </a>
              </div>
              <StressRunPreview />
            </div>
          </div>
        </section>

        <section className="section engagements" id="options" aria-labelledby="options-title">
          <div className="shell">
            <header className="section-head">
              <p className="eyebrow"><span />{t.options.kicker}</p>
              <h2 id="options-title">{t.options.title}</h2>
              <p className="section-lead">{t.options.lead}</p>
            </header>
            <div className="engagements__grid">
              {SECURITY_OPTIONS.map((id) => {
                const option = t.options.items[id];
                const primary = id === "scan-fix";

                return (
                  <article id={id} key={id} className={primary ? "offer offer--primary" : "offer"}>
                    <div className="offer__head">
                      <span className="feature-icon"><Icon name={OPTION_ICONS[id]} size={21} /></span>
                      {primary && <span className="offer__badge">{t.options.featured}</span>}
                    </div>
                    <h3>{option.title}</h3>
                    <p>{option.body}</p>
                    <a className={primary ? "btn btn-primary" : "offer__link"} href={`/?option=${id}#contact`}>
                      {option.cta}<Icon name="arrow" size={16} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="shell faq__layout">
            <h2 id="faq-title">{t.faq.title}</h2>
            <div>
              {t.faq.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}<Icon name="plus" size={20} /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section closing" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="shell closing__layout">
            <header id="founding">
              <p className="eyebrow"><span />{t.contact.kicker}</p>
              <h2 id="contact-title">{t.contact.title}</h2>
              <p className="section-lead">{t.contact.lead}</p>
            </header>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="site-footer__inner">
            <a className="brand-link" href="#top" aria-label={t.nav.home}>
              <Image src="/mark.png" alt="" width={31} height={34} unoptimized />
              <span>ClearBison</span>
            </a>
            <div className="site-footer__links">
              <span>{t.footer.productOf} <a href="https://logicbison.com">LogicBison</a></span>
              <a href="#top">{t.footer.backTop} <span aria-hidden="true">↑</span></a>
            </div>
          </div>
          <p className="site-footer__legal">{t.footer.legal}</p>
        </div>
      </footer>
    </>
  );
}
