import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/User";
import UserRole from "@/models/UserRole"; // UserRole model for roles

export async function POST(req) {
  try {
    await dbConnect();
    const { fullName, email, password, role } = await req.json();

    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({ fullName, email, password: hashedPassword });

    // Assign role
    const assignedRole = role === "provider" ? "provider" : "user";
    await UserRole.create({ user_id: user._id.toString(), role: assignedRole });

    return NextResponse.json({ success: true, user });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
