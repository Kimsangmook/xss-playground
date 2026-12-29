import { showNotice } from "../lib/notice";
import { AuthorLink } from "./AuthorLink";
import { CommentList } from "./CommentList";
import { Highlight } from "./Highlight";
import { NoteBody } from "./NoteBody";
import { SourceLink } from "./SourceLink";

interface Note {
  title: string;
  body: string;
  sourceUrl: string;
  author: { displayName: string; website: string };
  comments: { id: string; author: { displayName: string }; body: string }[];
}

interface Props {
  note: Note;
  searchTerm: string;
}

export const NotePage = ({ note, searchTerm }: Props) => {
  showNotice();
  return (
    <main>
      <h1>
        <Highlight text={note.title} term={searchTerm} />
      </h1>
      <AuthorLink author={note.author} />
      <SourceLink sourceUrl={note.sourceUrl} />
      <NoteBody body={note.body} />
      <CommentList comments={note.comments} />
    </main>
  );
};
