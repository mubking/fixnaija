import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import { NextResponse } from "next/server";

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const providerId = searchParams.get("providerId");

    if (!providerId) {
      return NextResponse.json(
        { success: false, message: "Provider ID is required" },
        { status: 400 }
      );
    }

    const reviews = await Review.find({ providerId })
      .populate("userId", "fullName")
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, reviews });
  } catch (err) {
    console.error("Get reviews error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
