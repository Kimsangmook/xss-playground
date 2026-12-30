import { marked } from "marked";

interface Props {
  body: string;
}

export const CommentBody = ({ body }: Props) => (
  <div
    className="comment-body"
    dangerouslySetInnerHTML={{ __html: marked.parse(body) as string }}
  />
);
