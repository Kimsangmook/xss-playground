import puppeteer from "puppeteer";
import type { Article } from "./store.js";

export const renderPdf = async ({ bodyHtml }: Article) => {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(`<main>${bodyHtml}</main>`);
    return Buffer.from(await page.pdf({ format: "A4" }));
  } finally {
    await browser.close();
  }
};
