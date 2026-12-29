"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { homeDefense } from "../i18n/homeDefense";
import styles from "./Home.module.css";

export function DefenseCatalog({ locale }: { locale: Locale }) {
  const copy = homeDefense[locale];
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [surface, setSurface] = useState("");

  const normalize = (value: string) =>
    value.normalize("NFKC").toLocaleLowerCase(locale);
  const terms = normalize(query.trim()).split(/\s+/);
  const results = copy.topics.filter(topic => {
    if (category && topic.category !== category) return false;
    if (surface && topic.surface !== surface) return false;

    const text = normalize(
      [
        topic.title,
        topic.check,
        copy.categories[topic.category],
        copy.surfaces[topic.surface],
      ].join(" ")
    );

    return terms.every(term => text.includes(term));
  });

  function reset() {
    setQuery("");
    setCategory("");
    setSurface("");
    searchInput.current?.focus();
  }

  return (
    <section
      id="defense-scenarios"
      className={styles.catalog}
      aria-labelledby="defense-scenarios-title"
    >
      <h2 id="defense-scenarios-title">{copy.catalogTitle}</h2>
      <p className="summary">{copy.catalogIntro}</p>

      <div className={styles.filters}>
        <label>
          {copy.search}
          <input
            ref={searchInput}
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        <label>
          {copy.category}
          <select
            value={category}
            onChange={event => setCategory(event.target.value)}
          >
            <option value="">{copy.all}</option>
            {Object.entries(copy.categories).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {copy.surface}
          <select
            value={surface}
            onChange={event => setSurface(event.target.value)}
          >
            <option value="">{copy.all}</option>
            {Object.entries(copy.surfaces).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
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
        {(query || category || surface) && (
          <button type="button" onClick={reset}>
            {copy.reset}
          </button>
        )}
      </div>

      <div className={styles.topicList}>
        {results.map(topic => (
          <article key={topic.title} className={styles.topic}>
            <div className={styles.topicMeta}>
              <span>{copy.surfaces[topic.surface]}</span>
              <span>{copy.categories[topic.category]}</span>
            </div>
            <h3>{topic.title}</h3>
            <p>{topic.check}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
