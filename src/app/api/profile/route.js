// /app/api/profile/route.js
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const user = await User.findOne({ email: session.user.email }).lean();

    console.log("🟡 FETCHED USER FROM DB:", user);

    return NextResponse.json({
      email: session.user.email,
      fullName: user?.fullName || session.user.name || null,
      phone: user?.phone ?? null,
    }, { status: 200 });

  } catch (error) {
    console.error("Profile GET error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}


export async function PATCH(request) {
  try {
    await dbConnect();
    const session = await getServerSession();
    if (!session?.user)
      return NextResponse.json({ success: false, message: "Not authenticated" }, { status: 401 });

    const data = await request.json();
    const updateData = {};

    if ("phone" in data) updateData.phone = data.phone;
    if ("fullName" in data) updateData.fullName = data.fullName;

    if ("password" in data && data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    console.log("🔵 UPDATE DATA:", updateData);

    const updated = await User.findOneAndUpdate(
      { email: session.user.email },
      updateData,
      { new: true }
    ).lean();

    console.log("🟢 UPDATED USER:", updated);

    return NextResponse.json({ success: true, user: updated });
  } catch (error) {
    console.error("Profile PATCH error:", error);
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}
