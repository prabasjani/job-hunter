const mongoose = require("mongoose");

const emailTemplateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    body: { type: String, required: true },
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    username: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    resumePath: { type: String, default: "" },
    preferredRoles: [{ type: String, trim: true }],
    templates: [emailTemplateSchema],
    followUpTemplate: {
      subject: { type: String, default: "Following up on my application for {{role}} at {{company}}" },
      body: {
        type: String,
        default:
          "Hi,\n\nI wanted to follow up on my application for the {{role}} role at {{company}}.\n\nRegards,\n{{username}}",
      },
    },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
