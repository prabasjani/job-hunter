const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || "false") === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const sendEmail = async ({ to, subject, text }) => {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  if (!to || !subject || !text) throw new Error("Missing email fields");
  return transporter.sendMail({ from, to, subject, text });
};

module.exports = { sendEmail };
