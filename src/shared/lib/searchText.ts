/** 전각·반각, 대소문자 차이를 없앤다. */
const normalize = (value: string, locale: string) =>
  value.normalize("NFKC").toLocaleLowerCase(locale);

/**
 * 검색어의 낱말이 모두 들어 있는지 보는 함수를 만든다.
 * 검색어가 비어 있으면 모두 맞는 것으로 본다.
 */
export const createTextMatcher = (query: string, locale: string) => {
  const terms = normalize(query, locale).split(/\s+/).filter(Boolean);
  return (...texts: (string | undefined)[]) => {
    const text = normalize(texts.filter(Boolean).join(" "), locale);
    return terms.every(term => text.includes(term));
  };
};

interface ISearchable {
  /** 가장 먼저 견주는 글. 여기에 맞으면 앞에 둔다. */
  title: string;
  /** 함께 견주는 나머지 글 */
  keywords?: (string | undefined)[];
}

/** 검색어에 맞는 것만 남기고, 제목이 맞는 것을 앞에 둔다. 나머지 순서는 그대로다. */
export const searchByText = <T extends ISearchable>(
  items: T[],
  query: string,
  locale: string
): T[] => {
  const matches = createTextMatcher(query, locale);
  const found = items.filter(item =>
    matches(item.title, ...(item.keywords ?? []))
  );
  if (!query.trim()) return found;
  return [
    ...found.filter(item => matches(item.title)),
    ...found.filter(item => !matches(item.title)),
  ];
};
