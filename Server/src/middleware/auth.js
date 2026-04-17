const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.send("No token");
  }

  try {
    const data = jwt.verify(token, "secret");
    req.user = data;
    next();
  } catch (err) {
    res.send("Invalid token");
  }
}

module.exports = auth;