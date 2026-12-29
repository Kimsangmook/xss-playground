"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/shared/config";

interface IEmbedContext {
  slug?: string;
  locale: Locale;
}

const Ctx = createContext<IEmbedContext>({ locale: DEFAULT_LOCALE });

export const useEmbedContext = () => useContext(Ctx);

export const EmbedContextProvider = ({
  slug,
  locale,
  children,
}: {
  slug: string;
  locale: Locale;
  children: React.ReactNode;
}) => {
  return <Ctx.Provider value={{ slug, locale }}>{children}</Ctx.Provider>;
};
