const User = require("../Models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// register
exports.register = async (req, res) => {
  const data = req.body;

  const hash = await bcrypt.hash(data.password, 10);

  const user = new User({
    username: data.username,
    email: data.email,
    password: hash
  });

  await user.save();

  res.send("User registered");
};

// login
exports.login = async (req, res) => {
  const data = req.body;

  const user = await User.findOne({ email: data.email });

  if (!user) {
    return res.send("User not found");
  }

  const ok = await bcrypt.compare(data.password, user.password);

  if (!ok) {
    return res.send("Wrong password");
  }

  const token = jwt.sign({ id: user._id }, "secret");

  res.json({ token });
};