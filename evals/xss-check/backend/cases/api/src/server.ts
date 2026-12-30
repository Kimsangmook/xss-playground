import { readFileSync } from "node:fs";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import express from "express";
import { resolvers } from "./resolvers.js";
import { routes } from "./routes.js";
import { sessionUser } from "./session.js";
import type { Context } from "./store.js";

const typeDefs = readFileSync(new URL("schema.graphql", import.meta.url), "utf8");
const apollo = new ApolloServer<Context>({ typeDefs, resolvers });
await apollo.start();

const app = express();
app.use(
  "/graphql",
  express.json(),
  expressMiddleware(apollo, {
    context: async ({ req }) => ({ user: sessionUser(req) }),
  })
);
app.use(routes);
app.listen(Number(process.env.PORT ?? 4000));
