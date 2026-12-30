import express, { Router } from "express";
import multer from "multer";
import { renderPdf } from "./pdf.js";
import { store } from "./store.js";

const AVATAR_TYPES = ["image/png", "image/jpeg", "image/webp"];
const CALLBACK = /^[A-Za-z_$][\w$]{0,40}$/;

const upload = multer({ limits: { fileSize: 5_000_000 } });
export const routes = Router();

routes.get("/articles/:id/print", (req, res) => {
  const article = store.article(req.params.id);
  if (!article) return res.sendStatus(404);
  return res.send(`<!doctype html>
<title>Print</title>
<h1>${article.title}</h1>
<p>${article.views} views</p>`);
});

routes.get("/articles/:id/pdf", async (req, res) => {
  const article = store.article(req.params.id);
  if (!article) return res.sendStatus(404);
  return res.type("application/pdf").send(await renderPdf(article));
});

routes.get("/articles/:id/embed.js", (req, res) => {
  const article = store.article(req.params.id);
  const callback = String(req.query.callback ?? "helpdesk");
  if (!article || !CALLBACK.test(callback)) return res.sendStatus(404);
  const data = JSON.stringify({ title: article.title });
  return res
    .type("application/javascript")
    .set("X-Content-Type-Options", "nosniff")
    .send(`/**/${callback}(${data});`);
});

routes.post("/attachments", upload.single("file"), (req, res) => {
  if (!req.file) return res.sendStatus(400);
  const { originalname: name, mimetype: type, buffer: data } = req.file;
  return res.status(201).json({ id: store.saveUpload({ name, type, data }).id });
});

routes.get("/attachments/:id", (req, res) => {
  const file = store.upload(req.params.id);
  if (!file) return res.sendStatus(404);
  return res.set("Content-Type", file.type).send(file.data);
});

routes.get("/avatars/:id", (req, res) => {
  const file = store.upload(req.params.id);
  if (!file || !AVATAR_TYPES.includes(file.type)) return res.sendStatus(404);
  return res
    .set("Content-Type", file.type)
    .set("X-Content-Type-Options", "nosniff")
    .send(file.data);
});

routes.use(express.static("public"));

routes.use((req, res) => {
  res.status(404).send(`No page at ${decodeURIComponent(req.path)}`);
});
