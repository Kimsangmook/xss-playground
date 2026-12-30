const express = require("express");
const store = require("./store");

const router = express.Router();

const page = script => `<!doctype html>
<meta charset="utf-8">
<div id="note"></div>
<script src="/assets/embed.js"></script>
<script>${script}</script>`;

router.get("/embed", (req, res) => {
  const label = String(req.query.label ?? "Shared note");
  res.send(
    page(`TeamNotes.mount({ target: "#note", label: ${JSON.stringify(label)} });`)
  );
});

router.get("/embed/:id", (req, res) => {
  const note = store.getNote(req.params.id);
  if (!note) return res.sendStatus(404);
  const data = JSON.stringify({ title: note.title }).replace(/</g, "\\u003c");
  return res.send(page(`TeamNotes.mount({ target: "#note", data: ${data} });`));
});

module.exports = router;
