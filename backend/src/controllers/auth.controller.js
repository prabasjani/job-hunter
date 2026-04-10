const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const register = async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password required" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "User already exists" });
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hash, role: role === "admin" ? "admin" : "user" });
  res.status(201).json({
    token: signToken(user._id),
    user: { id: user._id, email: user.email, role: user.role, onboardingCompleted: user.onboardingCompleted },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });
  res.json({
    token: signToken(user._id),
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
    },
  });
};

module.exports = { register, login };
