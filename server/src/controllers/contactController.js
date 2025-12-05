import nodemailer from "nodemailer";
import { generateEmailHTML } from "../utils/emailTemplate.js";

export const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      res.status(400);
      throw new Error("Name, email, and message are required.");
    }
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailSubject = subject
      ? `[Portfolio] ${subject}`
      : "[Portfolio] New contact form message";

    const mailOptions = {
      from: `"Portfolio – Uday Kumar Bisone" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: mailSubject,
      text: `
New message from portfolio contact form:

Name: ${name}
Email: ${email}
Subject: ${subject || "N/A"}

Message:
${message}
  `.trim(),
      html: generateEmailHTML({ name, email, subject, message }),
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Message sent successfully. I will get back to you soon!",
    });
  } catch (err) {
    next(err);
  }
};
