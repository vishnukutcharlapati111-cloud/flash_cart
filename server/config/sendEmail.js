import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.RESEND_API_KEY) {
  console.log("⚠️  RESEND_API_KEY not provided. Email functionality will be disabled.");
}

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ sendTo, subject, html }) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "FlashKart <onboarding@resend.dev>",
      to: sendTo,
      subject: subject,
      html: html,
    });

    if (error) {
      console.error("Email send error:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Email service error:", error.message);
    return null;
  }
};

export default sendEmail;
