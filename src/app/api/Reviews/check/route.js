import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(req) {
  await dbConnect();

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ canReview: false });
  }

  const { searchParams } = new URL(req.url);
  const providerId = searchParams.get("providerId");
  const userId = session.user.id;

  // prevent multiple reviews by same user
  const alreadyReviewed = await Review.findOne({
    providerId,
    userId,
  });

  return NextResponse.json({
    canReview: !alreadyReviewed,
  });
}
