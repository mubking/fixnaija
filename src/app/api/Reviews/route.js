import { dbConnect } from "@/lib/mongodb";
import Review from "@/models/Review";
import Booking from "@/models/Booking";
import Provider from "@/models/Provider";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  await dbConnect();

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { providerId, rating, comment } = await req.json();
    const userId = session.user.id;

    // 1️⃣ Check completed booking
    const booking = await Booking.findOne({
      providerId,
      userId,
      status: "completed",
    });

    if (!booking) {
      return NextResponse.json({
        success: false,
        message: "You can only review after completing a job",
      });
    }

    // 2️⃣ Prevent duplicate review
    const existing = await Review.findOne({
      bookingId: booking._id,
    });

    if (existing) {
      return NextResponse.json({
        success: false,
        message: "You already reviewed this service",
      });
    }

    // 3️⃣ Save review
    await Review.create({
      providerId,
      userId,
      bookingId: booking._id,
      rating,
      comment,
    });

    // 4️⃣ Recalculate provider rating
    const stats = await Review.aggregate([
      { $match: { providerId: booking.providerId } },
      {
        $group: {
          _id: null,
          avgRating: { $avg: "$rating" },
          count: { $sum: 1 },
        },
      },
    ]);

    await Provider.findByIdAndUpdate(providerId, {
      rating: {
        average: stats[0]?.avgRating || 0,
        count: stats[0]?.count || 0,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
