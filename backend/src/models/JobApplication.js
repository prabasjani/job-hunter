const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    companyName: { type: String, required: true, trim: true },
    hrMobileNumber: { type: String, trim: true },
    hrEmail: { type: String, required: true, lowercase: true, trim: true },
    role: { type: String, required: true, trim: true },
    templateId: { type: mongoose.Schema.Types.ObjectId },
    applicationStatus: {
      type: String,
      enum: ["Applied", "No Response", "Interview", "Offer", "Rejected"],
      default: "No Response",
    },
    applicationEmailSent: { type: Boolean, default: false },
    applicationEmailSentAt: { type: Date },
    applicationEmailSubject: { type: String, default: "" },
    applicationEmailBody: { type: String, default: "" },
    followUpSent: { type: Boolean, default: false },
    followUpSentAt: { type: Date },
    followUpEmailSubject: { type: String, default: "" },
    followUpEmailBody: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobApplication", jobApplicationSchema);
