import type { Request } from "express";
import { store } from "./store.js";

const sessions = new Map<string, string>();

export const sessionUser = (req: Request) => {
  const id = /(?:^|; )sid=([\w-]+)/.exec(req.headers.cookie ?? "")?.[1];
  const user = id && store.user(sessions.get(id) ?? "");
  if (!user) throw new Error("Not signed in");
  return user;
};
