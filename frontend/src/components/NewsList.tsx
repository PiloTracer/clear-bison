"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import styles from "./NewsList.module.css";

type Story = {
  id: string;
  title: string;
  url: string;
  source: string;
  published: string | null;
  summary: string;
};

type Payload = {
  language: string;
  generated_at: string | null;
  items: Story[];
  desk: { name: string; tagline: string; disclaimer: string };
};

export function NewsList() {
  const { locale, t } = useLocale();
  const [payload, setPayload] = useState<Payload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    fetch(`/api/news?lang=${encodeURIComponent(locale)}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<Payload>;
      })
      .then((body) => {
        setPayload(body);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setFailed(true);
        setPayload(null);
      });
    return () => controller.abort();
  }, [locale]);

  const items = payload?.items ?? [];
  const heading = payload?.desk.name || t.news.title;

  return (
    <main id="content" className={styles.page} tabIndex={-1}>
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow"><span />{t.news.kicker}</p>
          <h1>{heading}</h1>
          <p className="section-lead">{payload?.desk.tagline || t.news.lead}</p>
        </header>
        {failed ? <p className={styles.state}>{t.news.unavailable}</p> : null}
        {!failed && payload && items.length === 0 ? <p className={styles.state}>{t.news.empty}</p> : null}
        <ul className={styles.list}>
          {items.map((story) => (
            <li key={story.id}>
              <article>
                <p className={styles.meta}>
                  <span>{t.news.source}: {story.source}</span>
                  {story.published ? <time dateTime={story.published}>{formatWhen(story.published, locale)}</time> : null}
                </p>
                <h2><a href={story.url}>{story.title}</a></h2>
                <p>{story.summary}</p>
              </article>
            </li>
          ))}
        </ul>
        {payload?.desk.disclaimer ? <p className={styles.note}>{payload.desk.disclaimer}</p> : null}
      </div>
    </main>
  );
}

function formatWhen(value: string, locale: string) {
  const stamp = new Date(value);
  if (Number.isNaN(stamp.getTime())) return value;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(stamp);
}
