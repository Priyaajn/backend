import nodemailer from "nodemailer";

const sendEmail = async (to, subject, text) => {
  try {
    console.log("📧 Sending email to:", to);

    if (!to) {
      console.log("❌ No recipient email provided");
      return;
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log("❌ EMAIL_USER or EMAIL_PASS is missing from .env");
      return;
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.verify();
    console.log("✅ SMTP connection verified");

    const info = await transporter.sendMail({
      from: `"Appointment System" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });

    console.log("✅ Email sent successfully:", info.messageId);
    return info;

  } catch (error) {
    console.log("❌ Email error:", error.message);
    throw error;
  }
};

export default sendEmail;