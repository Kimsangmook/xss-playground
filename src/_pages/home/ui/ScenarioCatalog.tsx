"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { QuickTestCode } from "@/features/copy-code";
import type { Locale } from "@/shared/config";
import { createTextMatcher } from "@/shared/lib";
import { Badge, Button, ChipGroup, SearchField } from "@/shared/ui";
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

  const labels = Object.fromEntries(
    categories.map(({ key, label }) => [key, label])
  );
  const matches = createTextMatcher(query, locale);
  const matched = items.filter(item =>
    matches(item.title, item.summary, item.slug, labels[item.category])
  );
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
        <div className={styles.searchRow}>
          <SearchField
            ref={searchInput}
            className={styles.search}
            value={query}
            onValueChange={setQuery}
            aria-label={copy.search}
            placeholder={copy.searchPlaceholder}
            clearLabel={copy.clearSearch}
          />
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
        <ChipGroup
          label={copy.category}
          value={category}
          // 고른 분류를 다시 누르면 전체로 돌아간다.
          onChange={key => setCategory(key === category ? "" : key)}
          options={[
            { value: "", label: copy.all, count: matched.length },
            ...categories.map(({ key, label }) => ({
              value: key,
              label,
              count: countOf(key),
              disabled: countOf(key) === 0 && category !== key,
            })),
          ]}
        />
      </div>

      {results.length === 0 && (
        <div className={styles.empty}>
          <p>{copy.emptyHint}</p>
          <Button onClick={reset}>{copy.reset}</Button>
        </div>
      )}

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
