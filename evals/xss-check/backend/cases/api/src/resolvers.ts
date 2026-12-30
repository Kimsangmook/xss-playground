import DOMPurify from "isomorphic-dompurify";
import { HTML, HttpUrl } from "./scalars.js";
import { store, type ArticleInput, type Context } from "./store.js";

export const resolvers = {
  HTML,
  HttpUrl,
  Query: {
    article: (_: unknown, { id }: { id: string }) => store.article(id),
    me: (_: unknown, __: unknown, { user }: Context) => user,
  },
  Article: {
    comments: ({ id }: { id: string }) => store.comments(id),
  },
  Comment: {
    author: ({ authorId }: { authorId: string }) => store.user(authorId),
  },
  Mutation: {
    createArticle: (
      _: unknown,
      { input }: { input: ArticleInput },
      { user }: Context
    ) =>
      store.saveArticle(user.id, {
        ...input,
        bodyHtml: DOMPurify.sanitize(input.bodyHtml),
      }),
    importArticle: (
      _: unknown,
      { input }: { input: ArticleInput },
      { user }: Context
    ) => store.saveArticle(user.id, input),
    addComment: (
      _: unknown,
      { articleId, body }: { articleId: string; body: string },
      { user }: Context
    ) => store.saveComment(articleId, user.id, body),
    updateProfile: (
      _: unknown,
      fields: { displayName: string; website?: string },
      { user }: Context
    ) => store.saveUser(user.id, fields),
  },
};
