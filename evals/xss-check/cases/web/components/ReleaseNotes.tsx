import { renderChangelog } from "../lib/render";

interface Props {
  changelog: string;
}

export const ReleaseNotes = ({ changelog }: Props) => (
  <section
    className="release-notes"
    dangerouslySetInnerHTML={{ __html: renderChangelog(changelog) }}
  />
);
