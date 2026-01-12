// app/api/Reviews/add/route.js

import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; // Import your authOptions
import { NextResponse } from "next/server";

export async function POST(req) {
  await dbConnect();

  try {
    // ✅ Get session using your authOptions
    const session = await getServerSession(authOptions);

    // 🔐 Must be logged in
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { providerId, rating, comment } = await req.json();

    // Check required fields
    if (!providerId || !rating) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prevent multiple reviews by the same user
    const existing = await Review.findOne({
      providerId,
      userId: session.user.id,
    });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "You already reviewed this provider" },
        { status: 400 }
      );
    }

    // Create review
    const review = await Review.create({
      providerId,
      userId: session.user.id, // Correctly attach userId
      rating,
      comment,
    });

    return NextResponse.json({ success: true, review });
  } catch (err) {
    console.error("Add review error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
