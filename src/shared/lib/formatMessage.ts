/** "{key}" 자리를 values[key]로 바꾼다. 값이 없으면 자리를 그대로 둔다. */
export const formatMessage = (
  template: string | undefined,
  values: Record<string, string | number | boolean | undefined> = {}
): string =>
  (template ?? "").replace(/\{(\w+)\}/g, (placeholder, key) =>
    values[key] === undefined ? placeholder : String(values[key])
  );
