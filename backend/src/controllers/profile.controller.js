const User = require("../models/User");

const safeParse = (value, fallback) => {
  if (value === undefined) return fallback;
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
};

const cleanString = (value) => (typeof value === "string" ? value.trim() : "");

const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  res.json(user);
};

const completeOnboarding = async (req, res) => {
  const { username, email, roles, templates, followUpTemplate } = req.body;
  const nextUsername = cleanString(username);
  let nextEmail = cleanString(email) || req.user.email;
  const nextTemplates = safeParse(templates, []);
  const nextRoles = safeParse(roles, []);
  const nextFollowUp = safeParse(followUpTemplate, req.user.followUpTemplate);

  if (!nextUsername) return res.status(400).json({ message: "Username is required" });
  if (!Array.isArray(nextRoles)) return res.status(400).json({ message: "Roles must be an array" });
  if (!Array.isArray(nextTemplates)) return res.status(400).json({ message: "Templates must be an array" });
  const emailOwner = await User.findOne({ email: nextEmail });
  if (emailOwner && String(emailOwner._id) !== String(req.user._id)) nextEmail = req.user.email;

  const updates = {
    username: nextUsername,
    email: nextEmail,
    preferredRoles: nextRoles,
    templates: nextTemplates,
    followUpTemplate: nextFollowUp,
    onboardingCompleted: true,
  };
  if (req.file) updates.resumePath = req.file.path;
  try {
    const user = await User.findByIdAndUpdate(req.user._id, updates, { returnDocument: "after", runValidators: true }).select(
      "-password"
    );
    res.json(user);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Email already in use" });
    throw error;
  }
};

const updateProfile = async (req, res) => {
  const { username, email, roles, templates, followUpTemplate } = req.body;
  let nextEmail = email;
  if (typeof email === "string" && email.trim()) {
    const emailOwner = await User.findOne({ email: email.trim() });
    if (emailOwner && String(emailOwner._id) !== String(req.user._id)) nextEmail = req.user.email;
    else nextEmail = email.trim();
  }
  const updates = {
    username,
    email: nextEmail,
    preferredRoles: safeParse(roles, undefined),
    templates: safeParse(templates, undefined),
    followUpTemplate: safeParse(followUpTemplate, undefined),
  };
  if (req.file) updates.resumePath = req.file.path;
  Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);
  const user = await User.findByIdAndUpdate(req.user._id, updates, { returnDocument: "after", runValidators: true }).select(
    "-password"
  );
  res.json(user);
};

module.exports = { getMe, completeOnboarding, updateProfile };
