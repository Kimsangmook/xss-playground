const path = require("node:path");
const express = require("express");
const store = require("./store");

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(require("./session"));
app.use(require("./embed"));

app.get("/search", (req, res) => {
  const query = String(req.query.q ?? "");
  res.render("search", { query, notes: store.findNotes(query) });
});

app.get("/users/:id", (req, res) => {
  const user = store.getUser(req.params.id);
  if (!user) return res.sendStatus(404);
  return res.render("profile", { user });
});

app.post("/users/:id", (req, res) => {
  if (req.user.id !== req.params.id) return res.sendStatus(403);
  const { displayName, bio, website, accentColor } = req.body;
  store.saveUser(req.params.id, {
    displayName: String(displayName ?? "").slice(0, 80),
    bio: String(bio ?? "").slice(0, 500),
    website: String(website ?? "").slice(0, 200),
    accentColor: HEX_COLOR.test(accentColor) ? accentColor : "#336699",
  });
  return res.redirect(`/users/${req.params.id}`);
});

app.post("/notes", (req, res) => {
  const { title, body, summary, sourceUrl } = req.body;
  const note = store.createNote({
    authorId: req.user.id,
    title: String(title ?? ""),
    body: String(body ?? ""),
    summary: String(summary ?? ""),
    sourceUrl: String(sourceUrl ?? ""),
  });
  res.redirect(`/notes/${note.id}`);
});

app.post("/notes/:id/comments", (req, res) => {
  store.addComment(req.params.id, req.user.id, String(req.body.body ?? ""));
  res.redirect(`/notes/${req.params.id}`);
});

app.get("/notes/:id", (req, res) => {
  const note = store.getNote(req.params.id);
  if (!note) return res.sendStatus(404);
  return res.render("note", {
    viewer: req.user,
    pageSize: Number(req.query.size) || 20,
    initialState: { note, comments: store.listComments(note.id) },
  });
});

app.post("/announcements", (req, res) => {
  const { intro, blocks, lists } = req.body;
  store.addAnnouncement({ authorId: req.user.id, intro, blocks, lists });
  res.sendStatus(201);
});

app.get("/api/announcements", (req, res) => {
  res.json(store.listAnnouncements());
});

app.get("/api/notes/:id", (req, res) => {
  const note = store.getNote(req.params.id);
  if (!note) return res.sendStatus(404);
  return res.json({
    ...note,
    author: store.getUser(note.authorId),
    comments: store.listComments(note.id),
  });
});

app.listen(process.env.PORT ?? 4000);
