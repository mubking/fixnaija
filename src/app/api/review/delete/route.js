import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import { NextResponse } from "next/server";

export async function DELETE(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const reviewId = searchParams.get("id");

    if (!reviewId) {
      return NextResponse.json(
        { success: false, message: "Review ID is required" },
        { status: 400 }
      );
    }

    const review = await Review.findById(reviewId);
    if (!review) {
      return NextResponse.json(
        { success: false, message: "Review not found" },
        { status: 404 }
      );
    }

    await Review.findByIdAndDelete(reviewId);

    return NextResponse.json({ success: true, message: "Review deleted" });
  } catch (err) {
    console.error("Delete review error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
