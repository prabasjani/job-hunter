const JobApplication = require("../models/JobApplication");
const User = require("../models/User");
const { sendEmail } = require("../services/email.service");
const { renderTemplate } = require("../utils/template");

const createJob = async (req, res) => {
  const { companyName, hrMobileNumber, hrEmail, role, templateId } = req.body;
  const user = await User.findById(req.user._id);
  if (!user.onboardingCompleted) return res.status(403).json({ message: "Complete onboarding first" });
  const selectedTemplate = user.templates.find((t) => String(t._id) === String(templateId));
  if (!selectedTemplate) return res.status(400).json({ message: "Invalid template" });
  const payload = { company: companyName, role, username: user.username || user.email };
  const subject = renderTemplate(selectedTemplate.subject, payload);
  const text = renderTemplate(selectedTemplate.body, payload);
  let emailSent = false;
  try {
    await sendEmail({ to: hrEmail, subject, text });
    emailSent = true;
  } catch (e) {}
  const job = await JobApplication.create({
    userId: user._id,
    companyName,
    hrMobileNumber,
    hrEmail,
    role,
    templateId,
    applicationStatus: "No Response",
    applicationEmailSent: emailSent,
    applicationEmailSentAt: emailSent ? new Date() : null,
    applicationEmailSubject: subject,
    applicationEmailBody: text,
  });
  res.status(201).json(job);
};

const listJobs = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const q = req.query.q || "";
  const status = req.query.status;
  const query = {
    userId: req.user._id,
    ...(q ? { $or: [{ companyName: { $regex: q, $options: "i" } }, { role: { $regex: q, $options: "i" } }] } : {}),
    ...(status ? { applicationStatus: status } : {}),
  };
  const [items, total] = await Promise.all([
    JobApplication.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    JobApplication.countDocuments(query),
  ]);
  res.json({ items, total, page, limit });
};

const getJob = async (req, res) => {
  const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
};

const updateJob = async (req, res) => {
  const updates = (({ companyName, hrMobileNumber, hrEmail, role, applicationStatus }) => ({
    companyName,
    hrMobileNumber,
    hrEmail,
    role,
    applicationStatus,
  }))(req.body);
  Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);
  const job = await JobApplication.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, updates, { new: true });
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
};

const deleteJob = async (req, res) => {
  const job = await JobApplication.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json({ message: "Deleted" });
};

module.exports = { createJob, listJobs, getJob, updateJob, deleteJob };
