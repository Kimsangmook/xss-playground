interface Props {
  author: { displayName: string; website: string };
}

export const AuthorLink = ({ author }: Props) =>
  author.website ? (
    <a href={author.website} target="_blank" rel="noopener noreferrer">
      {author.displayName}
    </a>
  ) : (
    <span>{author.displayName}</span>
  );
