import { Resend } from "resend";
import { generateEmailHTML } from "../utils/emailTemplate.js";
import dotenv from "dotenv";
dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      res.status(400);
      throw new Error("Name, email, and message are required.");
    }

    const mailSubject = subject
      ? `[Portfolio] ${subject}`
      : "[Portfolio] New contact form message";

    const data = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.EMAIL_TO,
      subject: mailSubject,
      html: generateEmailHTML({ name, email, subject, message }),
      reply_to: email,
    });

    res.status(200).json({
      success: true,
      message: "Message sent successfully. I will get back to you soon!",
    });
  } catch (err) {
    console.error(err);
    next(err);
  }
};
