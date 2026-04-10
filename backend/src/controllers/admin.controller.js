const User = require("../models/User");
const JobApplication = require("../models/JobApplication");

const getUsers = async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
};

const getUserDetails = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  const applications = await JobApplication.find({ userId: user._id }).sort({ createdAt: -1 });
  res.json({ user, applications });
};

const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await JobApplication.deleteMany({ userId: req.params.id });
  res.json({ message: "User and applications deleted" });
};

const getAllApplications = async (req, res) => {
  const apps = await JobApplication.find().populate("userId", "username email role").sort({ createdAt: -1 });
  res.json(apps);
};

const deleteApplication = async (req, res) => {
  const app = await JobApplication.findByIdAndDelete(req.params.id);
  if (!app) return res.status(404).json({ message: "Application not found" });
  res.json({ message: "Application deleted" });
};

module.exports = { getUsers, getUserDetails, deleteUser, getAllApplications, deleteApplication };
