import type { TBypass, TOutput } from "../model/samples";

export interface IItem {
  title: string;
  body: string;
}

/** 본문의 <code>와 <strong>은 CodeText가 요소로 바꾼다. */
export interface IDefenseI18n {
  seoTitle: string;
  seoDescription: string;
  title: string;
  summary: string;
  tocLabel: string;
  labels: { before: string; after: string; recheck: string };
  principles: {
    title: string;
    intro: string;
    headers: { method: string; does: string; where: string };
    rows: { method: string; does: string; where: string }[];
    notes: string[];
  };
  byOutput: { title: string; intro: string; items: Record<TOutput, IItem> };
  framework: {
    title: string;
    intro: string;
    headers: { place: string; why: string; fix: string };
    rows: { place: string; why: string; fix: string }[];
    notes: string[];
  };
  sanitize: {
    title: string;
    intro: string;
    log: {
      title: string;
      body: string;
      defaults: string;
      steps: string[];
      codeLabel: string;
      notes: string[];
    };
    bypass: { title: string; items: Record<TBypass, IItem> };
    ops: { title: string; items: IItem[]; linkCodeLabel: string };
  };
  isolation: {
    title: string;
    intro: string;
    items: IItem[];
    message: { title: string; items: string[] };
  };
  myths: {
    title: string;
    headers: { myth: string; fact: string };
    rows: { myth: string; fact: string }[];
  };
  extra: { title: string; intro: string; items: IItem[]; codeLabel: string };
  verify: {
    title: string;
    intro: string;
    steps: string[];
    checkLink: string;
    skillLink: string;
    learnLink: string;
  };
}
