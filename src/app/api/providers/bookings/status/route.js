import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  await dbConnect();

  const session = await getServerSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { bookingId, status } = await req.json();

  if (!["accepted", "completed", "cancelled"].includes(status)) {
    return NextResponse.json(
      { error: "Invalid status" },
      { status: 400 }
    );
  }

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    return NextResponse.json(
      { error: "Booking not found" },
      { status: 404 }
    );
  }

  // OPTIONAL: ensure this provider owns the booking
  if (booking.providerId.toString() !== session.user.providerId) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  booking.status = status;
  await booking.save();

  return NextResponse.json({ success: true, booking });
}
