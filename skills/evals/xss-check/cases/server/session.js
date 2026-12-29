const store = require("./store");

module.exports = (req, res, next) => {
  const id = req.get("x-user-id");
  const user = id && store.getUser(id);
  if (!user) return res.sendStatus(401);
  req.user = user;
  return next();
};
