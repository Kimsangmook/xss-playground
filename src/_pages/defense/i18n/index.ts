import type { Locale } from "@/shared/config";
import { en } from "./en";
import { ja } from "./ja";
import { ko } from "./ko";
import type { IDefenseI18n } from "./types";
import { zh } from "./zh";

export type { IDefenseI18n } from "./types";

/** 언어마다 파일을 나눴다. 키가 같은지는 `tests/i18n.test.ts`가 값을 가져와 검사한다. */
export const I18N: Record<Locale, IDefenseI18n> = { ko, en, ja, zh };
