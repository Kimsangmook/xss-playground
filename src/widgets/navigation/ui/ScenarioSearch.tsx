"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ALL_CATEGORIES,
  getScenarioI18n,
  SCENARIOS,
} from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import type { IDictionary } from "@/shared/i18n";
import { searchByText } from "@/shared/lib";
import { Kbd, SearchField } from "@/shared/ui";
import { SEARCH_I18N } from "../i18n";
import styles from "./ScenarioSearch.module.css";

/** 글을 쓰는 중에는 단축키로 보지 않는다. */
const TYPING = "input, textarea, select, [contenteditable], dialog[open]";

interface Props {
  locale: Locale;
  dict: IDictionary;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

/** 어느 화면에서나 시나리오를 찾아 바로 여는 검색 창. `/` 키로 연다. */
export const ScenarioSearch = ({
  locale,
  dict,
  open,
  onOpen,
  onClose,
}: Props) => {
  const t = SEARCH_I18N[locale];
  const router = useRouter();
  const listId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  // 홈 목록과 같은 순서로, 같은 분류끼리 모은다.
  const items = useMemo(
    () =>
      [...SCENARIOS]
        .sort(
          (a, b) =>
            ALL_CATEGORIES.indexOf(a.category) -
            ALL_CATEGORIES.indexOf(b.category)
        )
        .map(({ slug, category }) => {
          const meta = getScenarioI18n(locale, slug);
          const label = dict.categories[category] ?? category;
          return {
            slug,
            title: meta?.title ?? slug,
            summary: meta?.summary ?? "",
            category: label,
            keywords: [meta?.summary, slug, label],
          };
        }),
    [locale, dict.categories]
  );
  const results = searchByText(items, query, locale);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      setQuery("");
      setActive(0);
      element.showModal();
    }
    if (!open && element.open) element.close();
  }, [open]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest(TYPING))
        return;
      event.preventDefault();
      onOpen();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onOpen]);

  const move = (next: number) => {
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  const hrefOf = (slug: string) => `/${locale}/scenarios/${slug}`;

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={t.open}
      onClose={onClose}
      // Esc는 검색어가 있으면 먼저 지우고, 없으면 닫는다.
      onCancel={event => {
        if (!query) return;
        event.preventDefault();
        setQuery("");
      }}
      // 창 바깥의 어두운 곳을 누르면 닫는다.
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <SearchField
          size="lg"
          className={styles.field}
          value={query}
          onValueChange={value => {
            setQuery(value);
            setActive(0);
          }}
          placeholder={t.placeholder}
          clearLabel={t.clear}
          role="combobox"
          aria-label={t.open}
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            results[active] ? `${listId}-${results[active].slug}` : undefined
          }
          onKeyDown={event => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!results.length) return;
              const step = event.key === "ArrowDown" ? 1 : -1;
              move((active + step + results.length) % results.length);
            }
            if (event.key === "Enter" && results[active]) {
              event.preventDefault();
              router.push(hrefOf(results[active].slug));
              onClose();
            }
            if (event.key === "Escape" && query) {
              event.preventDefault();
              setQuery("");
              setActive(0);
            }
          }}
        />

        <p role="status" className="visually-hidden">
          {results.length
            ? t.count.replace("{count}", String(results.length))
            : t.empty}
        </p>

        <div
          ref={list}
          id={listId}
          role="listbox"
          aria-label={t.results}
          className={styles.list}
        >
          {results.map((item, index) => (
            <Link
              key={item.slug}
              id={`${listId}-${item.slug}`}
              role="option"
              aria-selected={index === active}
              tabIndex={-1}
              href={hrefOf(item.slug)}
              className={styles.option}
              onClick={onClose}
              onMouseMove={() => index !== active && setActive(index)}
            >
              <span className={styles.title}>{item.title}</span>
              <span className={styles.category}>{item.category}</span>
              <span className={styles.summary}>{item.summary}</span>
            </Link>
          ))}
        </div>

        {results.length === 0 && (
          <div className={styles.empty}>
            <strong>{t.empty}</strong>
            <span>{t.emptyHint}</span>
          </div>
        )}

        <p className={styles.keys} aria-hidden="true">
          <span>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            {t.move}
          </span>
          <span>
            <Kbd>Enter</Kbd>
            {t.go}
          </span>
          <span>
            <Kbd>Esc</Kbd>
            {t.close}
          </span>
        </p>
      </div>
    </dialog>
  );
};
