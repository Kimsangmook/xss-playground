import { renderNote } from "../lib/render";

interface Props {
  body: string;
}

export const NoteBody = ({ body }: Props) => (
  <article dangerouslySetInnerHTML={{ __html: renderNote(body) }} />
);
