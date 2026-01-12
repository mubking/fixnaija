import { dbConnect } from "@/lib/mongodb";
import Provider from "@/models/Provider";
import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/sendEmail";

// 📌 GET — fetch provider by ID
export async function GET(req, context) {
  console.log("📥 GET /providers/[id]");

  try {
    await dbConnect();
    const params = await context.params;

    const provider = await Provider.findById(params.id).lean();

    if (!provider) {
      return NextResponse.json(
        { success: false, message: "Provider not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: provider,
    });
  } catch (error) {
    console.error("❌ Fetch error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

// 📌 PATCH — update provider & SEND EMAIL HERE
export async function PATCH(req, context) {
  console.log("🔥 PATCH /providers/[id] HIT");

  try {
    await dbConnect();
    console.log("✅ DB Connected");

    const params = await context.params;
    const { status } = await req.json();

    console.log("👉 Updating provider:", params.id, "to:", status);

    const provider = await Provider.findByIdAndUpdate(
      params.id,
      { status },
      { new: true }
    );

    if (!provider) {
      console.log("❌ Provider not found");
      return NextResponse.json(
        { success: false, message: "Provider not found" },
        { status: 404 }
      );
    }

    console.log("✅ Provider updated:", provider.email);

   if (status === "approved" || status === "rejected") {
  console.log("📨 Sending email to:", provider.email);

  const htmlContent =
    status === "approved"
      ? `<h2>Congratulations ${provider.firstName}!</h2>
         <p>Your application to join FixNaija has been <b style="color:green;">APPROVED</b>.</p>
         <p>You can now log in and start receiving jobs.</p>`
      : `<h2>Hello ${provider.firstName},</h2>
         <p>Your application was <b style="color:red;">REJECTED</b>.</p>
         <p>You may update your details and reapply anytime.</p>`;

  const emailRes = await sendEmail({
    to: provider.email,
    subject:
      status === "approved"
        ? "Your FixNaija Provider Application is Approved 🎉"
        : "Your FixNaija Provider Application Was Not Approved",
    html: htmlContent,
  });

  console.log("📧 Email result:", emailRes);
}

    return NextResponse.json({
      success: true,
      message: `Provider status updated to '${status}'`,
      data: provider,
    });

  } catch (error) {
    console.error("❌ PATCH ERROR:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
