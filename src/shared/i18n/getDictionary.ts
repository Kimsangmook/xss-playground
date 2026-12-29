import type { Locale } from "@/shared/config";
import { en } from "./en";
import { ja } from "./ja";
import { ko } from "./ko";
import type { IDictionary } from "./types";
import { zh } from "./zh";

export const DICTIONARIES: Record<Locale, IDictionary> = { ko, en, ja, zh };

export const getDictionary = (locale: Locale): IDictionary =>
  DICTIONARIES[locale];
