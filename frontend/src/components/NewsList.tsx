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

const FAVORITE_COUNT = 3;
const COLUMN_COUNT = 3;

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
  const lead = items[0];
  const favorites = items.slice(1, 1 + FAVORITE_COUNT);
  const columns = intoColumns(items.slice(1 + FAVORITE_COUNT));
  const hasWire = Boolean(lead) || columns.some((column) => column.length > 0);

  return (
    <main id="content" className={styles.page} tabIndex={-1}>
      <div className="shell">
        <header className={styles.head}>
          <p className={styles.kicker}>{t.news.kicker}</p>
          <h1>{heading}</h1>
          <p className={styles.standfirst}>{payload?.desk.tagline || t.news.lead}</p>
        </header>

        {failed ? (
          <div className={styles.state}>
            <p>{t.news.unavailable}</p>
          </div>
        ) : null}

        {!failed && payload && !hasWire ? (
          <div className={styles.state}>
            <p>{t.news.empty}</p>
            <p className={styles.stateHint}>{t.news.emptyHint}</p>
          </div>
        ) : null}

        {!failed && hasWire ? (
          <div className={styles.wire}>
            {lead ? (
              <section className={styles.lead} aria-labelledby="news-lead">
                <p className={styles.label} id="news-lead">{t.news.topStory}</p>
                <Headline story={lead} size="lg" hot />
              </section>
            ) : null}

            {favorites.length > 0 ? (
              <section className={styles.favorites} aria-labelledby="news-favorites">
                <p className={styles.label} id="news-favorites">{t.news.favorites}</p>
                <div className={styles.favoritesGrid}>
                  {favorites.map((story) => (
                    <Headline key={story.id || story.url} story={story} size="md" />
                  ))}
                </div>
              </section>
            ) : null}

            {columns.some((column) => column.length > 0) ? (
              <section className={styles.columns} aria-label={heading}>
                {columns.map((column, index) => (
                  <div className={styles.column} key={index}>
                    {column.map((story) => (
                      <Headline key={story.id || story.url} story={story} size="sm" />
                    ))}
                  </div>
                ))}
              </section>
            ) : null}

            <footer className={styles.foot}>
              <div className={styles.legal}>
                <p>{t.news.methodology}</p>
                {payload?.desk.disclaimer ? <p>{payload.desk.disclaimer}</p> : null}
                <p>{t.news.about}</p>
              </div>
            </footer>
          </div>
        ) : null}
      </div>
    </main>
  );
}

function Headline({ story, size, hot = false }: { story: Story; size: "lg" | "md" | "sm"; hot?: boolean }) {
  const { locale, t } = useLocale();
  const published = formatWhen(story.published, locale);
  const Title = size === "lg" ? "h2" : "h3";
  const titleClass =
    size === "lg" ? styles.titleLg : size === "md" ? styles.titleMd : styles.titleSm;

  return (
    <article className={styles.story}>
      <Title className={titleClass}>
        <a
          className={`${styles.titleLink} ${hot ? styles.titleLinkHot : ""}`}
          href={story.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {story.title}
        </a>
      </Title>
      <p className={styles.meta}>
        {story.source}
        {published ? ` · ${published}` : ""}
      </p>
      {story.summary ? (
        <div className={size === "lg" ? styles.summaryLg : styles.summary}>
          <p className={styles.summaryLabel}>{t.news.summary}</p>
          <p className={styles.summaryText}>{story.summary}</p>
          <a
            className={styles.original}
            href={story.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.news.readOriginal.replace("{publisher}", story.source.trim() || t.news.publisherFallback)}
          </a>
        </div>
      ) : null}
    </article>
  );
}

function intoColumns(stories: Story[]): Story[][] {
  const columns: Story[][] = Array.from({ length: COLUMN_COUNT }, () => []);
  stories.forEach((story, index) => columns[index % COLUMN_COUNT].push(story));
  return columns;
}

function formatWhen(value: string | null, locale: string): string | null {
  if (!value) return null;
  const stamp = new Date(value);
  if (Number.isNaN(stamp.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(stamp);
}
