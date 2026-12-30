import { CommentBody } from "./CommentBody";

interface Comment {
  id: string;
  author: { displayName: string };
  body: string;
}

interface Props {
  comments: Comment[];
}

export const CommentList = ({ comments }: Props) => (
  <ul className="comments">
    {comments.map(comment => (
      <li key={comment.id}>
        <span className="author" title={comment.author.displayName}>
          {comment.author.displayName}
        </span>
        <CommentBody body={comment.body} />
      </li>
    ))}
  </ul>
);
