import { NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";

export const runtime = "nodejs"; // IMPORTANT for Vercel

export async function POST(req: Request) {
  try {
    const { to, from, email, message } = await req.json();
    const isValidEmail = (email: string) =>
      /^[^\s@]+@([^\s@]+\.)+[^\s@]{2,}$/.test(email.trim());

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid recipient email" },
        { status: 400 },
      );
    }

    console.log(`Sending email to: ${email} from: ${from} to: ${to}`, message);
    await transporter.sendMail({
      from: `"${from}" <myvalentines-greetings@email.test>`,
      to: email,
      subject: "💖 A Valentine Just for You!",
      html: `
  <div style="
    font-family: 'Helvetica', Arial, sans-serif;
    padding: 30px;
    max-width: 600px;
    margin: auto;
    background: linear-gradient(135deg, #ffe4e6, #fff0f5);
    border-radius: 20px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
    text-align: center;
    color: #333;
  ">
    
    <!-- Header -->
    <h2 style="
      font-size: 28px;
      color: #e91e63;
      margin-bottom: 10px;
    ">
      💖 Happy Valentine’s Day 💖
    </h2>

    <!-- Recipient -->
    <p style="
      font-size: 18px;
      margin-bottom: 20px;
      font-weight: 500;
    ">
      Dear ${to},
    </p>

    <!-- Message Body -->
    <p style="
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 30px;
      padding: 0 10px;
    ">
      ${message}
    </p>

    <!-- Signature -->
    <p style="
      font-size: 16px;
      font-weight: 600;
      color: #e91e63;
    ">
      — ${from}
    </p>

    <!-- Footer Heart Decoration -->
    <div style="margin-top: 25px; font-size: 24px; color: #ff80ab;">
      💌💖💌
    </div>
<div style="margin-top: 25px; font-size: 24px; color: #ff80ab;">
 This email was sent using My Valentines App. Create your own personalized Valentine’s card at <a href="https://myvalentine-greetings.vercel.app" style="color: #e91e63; text-decoration: none;">myvalentine-greetings.vercel.app</a>!
 <br />
  <div style="font-size: 12px; color: #999;">
    This is an automated message. Please do not reply.
  </div>
<br />
<div style="font-size: 12px; color: #999;">
 Developed by webcoderph.
 </div>
  </div>
`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
