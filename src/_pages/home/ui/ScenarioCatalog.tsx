"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { QuickTestCode } from "@/features/copy-code";
import type { Locale } from "@/shared/config";
import { Badge, Button } from "@/shared/ui";
import { homeCopy } from "../i18n/homeCopy";
import styles from "./Home.module.css";

export interface ICatalogItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
}

interface Props {
  locale: Locale;
  items: ICatalogItem[];
  /** 분류 이름. 목록에 보이는 순서대로 준다. */
  categories: { key: string; label: string }[];
}

export const ScenarioCatalog = ({ locale, items, categories }: Props) => {
  const copy = homeCopy[locale];
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const normalize = (value: string) =>
    value.normalize("NFKC").toLocaleLowerCase(locale);
  const labels = Object.fromEntries(
    categories.map(({ key, label }) => [key, label])
  );
  const terms = normalize(query.trim()).split(/\s+/);
  const matched = items.filter(item => {
    const text = normalize(
      [item.title, item.summary, item.slug, labels[item.category]].join(" ")
    );
    return terms.every(term => text.includes(term));
  });
  const results = matched.filter(
    item => !category || item.category === category
  );
  const countOf = (key: string) =>
    matched.filter(item => item.category === key).length;

  const reset = () => {
    setQuery("");
    setCategory("");
    searchInput.current?.focus();
  };

  return (
    <>
      <div className={styles.filters}>
        <label className={styles.search}>
          <span>{copy.search}</span>
          <input
            ref={searchInput}
            type="search"
            value={query}
            placeholder={copy.searchPlaceholder}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        <div className={styles.chips} role="group" aria-label={copy.category}>
          <Button
            size="sm"
            aria-pressed={category === ""}
            onClick={() => setCategory("")}
          >
            {copy.all} <span className={styles.count}>{matched.length}</span>
          </Button>
          {categories.map(({ key, label }) => (
            <Button
              key={key}
              size="sm"
              aria-pressed={category === key}
              disabled={countOf(key) === 0 && category !== key}
              onClick={() => setCategory(category === key ? "" : key)}
            >
              {label} <span className={styles.count}>{countOf(key)}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className={styles.resultBar}>
        <p role="status">
          {results.length
            ? copy.resultCount.replace(
                "{count}",
                new Intl.NumberFormat(locale).format(results.length)
              )
            : copy.empty}
        </p>
        {(query || category) && (
          <Button variant="quiet" size="sm" onClick={reset}>
            {copy.reset}
          </Button>
        )}
      </div>

      <ul className={styles.scenarioList}>
        {results.map(item => (
          <li key={item.slug} className={styles.scenario}>
            <Badge>{labels[item.category]}</Badge>
            <h3>
              <Link href={`/${locale}/scenarios/${item.slug}`}>
                {item.title}
              </Link>
            </h3>
            <p>{item.summary}</p>
            <div className={styles.scenarioFoot}>
              <QuickTestCode slug={item.slug} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};
