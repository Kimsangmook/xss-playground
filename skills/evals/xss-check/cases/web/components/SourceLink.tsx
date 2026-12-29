import { toHttpUrl } from "../lib/url";

interface Props {
  sourceUrl: string;
}

export const SourceLink = ({ sourceUrl }: Props) => {
  const href = toHttpUrl(sourceUrl);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      Source
    </a>
  );
};
