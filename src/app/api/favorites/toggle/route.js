// /app/api/favorites/toggle/route.js
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Favorite from "@/models/Favorite";
import { getServerSession } from "next-auth";

export async function POST(request) {
  try {
    await dbConnect();

    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const providerId = body.providerId;
    if (!providerId) {
      return NextResponse.json(
        { success: false, message: "providerId is required" },
        { status: 400 }
      );
    }

    const userEmail = session.user.email;

    // Check if already in favorites
    const existing = await Favorite.findOne({ userEmail, providerId });

    if (existing) {
      // Remove favorite
      await Favorite.deleteOne({ _id: existing._id });

      // return both old and new shapes for compatibility
      return NextResponse.json({
        success: true,
        removed: true,
        added: false,
        favorite: false,
        message: "Removed from favorites",
      });
    }

    // Add new favorite
    const created = await Favorite.create({ userEmail, providerId });

    return NextResponse.json({
      success: true,
      added: true,
      removed: false,
      favorite: true,
      message: "Added to favorites",
      id: created._id,
    });

  } catch (error) {
    console.error("Favorite TOGGLE error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}
