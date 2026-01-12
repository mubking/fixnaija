import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  const { providerId, date, time } = await req.json();

  if (!providerId || !date || !time) {
    return NextResponse.json(
      { success: false, message: "Missing fields" },
      { status: 400 }
    );
  }

  const booking = await Booking.create({
    userId: session.user.id,
    providerId,
    date,
    time,
    status: "pending",
  });

  return NextResponse.json({
    success: true,
    booking,
  });
}
