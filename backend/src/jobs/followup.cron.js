const cron = require("node-cron");
const JobApplication = require("../models/JobApplication");
const User = require("../models/User");
const { sendEmail } = require("../services/email.service");
const { renderTemplate } = require("../utils/template");

const startFollowUpCron = () => {
  cron.schedule("0 * * * *", async () => {
    const cutoff = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    const jobs = await JobApplication.find({
      applicationStatus: "No Response",
      followUpSent: false,
      createdAt: { $lte: cutoff },
    });
    for (const job of jobs) {
      const user = await User.findById(job.userId);
      if (!user || !user.followUpTemplate) continue;
      const payload = { company: job.companyName, role: job.role, username: user.username || user.email };
      try {
        const followUpSubject = renderTemplate(user.followUpTemplate.subject, payload);
        const followUpBody = renderTemplate(user.followUpTemplate.body, payload);
        await sendEmail({
          to: job.hrEmail,
          subject: followUpSubject,
          text: followUpBody,
        });
        job.followUpSent = true;
        job.followUpSentAt = new Date();
        job.followUpEmailSubject = followUpSubject;
        job.followUpEmailBody = followUpBody;
        await job.save();
      } catch (e) {}
    }
  });
};

module.exports = { startFollowUpCron };
