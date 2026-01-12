import nodemailer from "nodemailer";

export async function sendEmail({ to, subject, html }) {
  try {
    console.log("📨 Preparing Gmail SMTP transporter...");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    console.log("📨 Sending email...");
    console.log("From:", process.env.EMAIL_FROM);
    console.log("To:", to);
    console.log("Subject:", subject);

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log("✅ Email sent!");
    console.log("SMTP Response:", info);

    return { success: true, info };
  } catch (error) {
    console.error("❌ Email Error:", error);
    return { success: false, error: error.toString() };
  }
}
