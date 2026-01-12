import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  await dbConnect();

  const reviews = await Review.find({
    providerId: params.id,
  })
    .populate("userId", "name image")
    .sort({ createdAt: -1 });

  return NextResponse.json({ success: true, reviews });
}
