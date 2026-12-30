export type User = { id: string; displayName: string; website?: string };
export type Context = { user: User };
export type ArticleInput = {
  title: string;
  bodyHtml: string;
  summary?: string;
  sourceUrl?: string;
};
export type Article = ArticleInput & {
  id: string;
  authorId: string;
  views: number;
};
export type Upload = { id: string; name: string; type: string; data: Buffer };

const users = new Map<string, User>();
const articles = new Map<string, Article>();
const comments = new Map<string, { id: string; authorId: string; body: string }[]>();
const uploads = new Map<string, Upload>();
let nextId = 1;

export const store = {
  user: (id: string) => users.get(id),
  saveUser: (id: string, fields: Omit<User, "id">) => {
    const user = { id, ...fields };
    users.set(id, user);
    return user;
  },
  article: (id: string) => articles.get(id),
  saveArticle: (authorId: string, input: ArticleInput) => {
    const article = { id: String(nextId++), authorId, views: 0, ...input };
    articles.set(article.id, article);
    return article;
  },
  comments: (articleId: string) => comments.get(articleId) ?? [],
  saveComment: (articleId: string, authorId: string, body: string) => {
    const comment = { id: String(nextId++), authorId, body };
    comments.set(articleId, [...store.comments(articleId), comment]);
    return comment;
  },
  upload: (id: string) => uploads.get(id),
  saveUpload: (upload: Omit<Upload, "id">) => {
    const saved = { id: String(nextId++), ...upload };
    uploads.set(saved.id, saved);
    return saved;
  },
};
