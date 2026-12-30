const notes = new Map();
const users = new Map();
const comments = new Map();
const announcements = [];
let nextId = 1;

const createNote = ({ authorId, title, body, summary, sourceUrl }) => {
  const note = { id: String(nextId++), authorId, title, body, summary, sourceUrl };
  notes.set(note.id, note);
  return note;
};

const getNote = id => notes.get(id);

const findNotes = query =>
  [...notes.values()].filter(note =>
    note.title.toLowerCase().includes(query.toLowerCase())
  );

const getUser = id => users.get(id);

const saveUser = (id, fields) => {
  const user = { ...users.get(id), id, ...fields };
  users.set(id, user);
  return user;
};

const addComment = (noteId, authorId, body) => {
  const list = comments.get(noteId) ?? [];
  list.push({ id: String(nextId++), author: users.get(authorId), body });
  comments.set(noteId, list);
};

const listComments = noteId => comments.get(noteId) ?? [];

const addAnnouncement = announcement => announcements.push(announcement);

const listAnnouncements = () => announcements;

module.exports = {
  addAnnouncement,
  addComment,
  createNote,
  findNotes,
  getNote,
  getUser,
  listAnnouncements,
  listComments,
  saveUser,
};
