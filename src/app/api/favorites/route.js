// /app/api/favorites/route.js
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Favorite from "@/models/Favorite";
import Provider from "@/models/Provider";
import { getServerSession } from "next-auth";

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession();
    if (!session?.user) return NextResponse.json([], { status: 200 });

    const favorites = await Favorite.find({ userEmail: session.user.email }).populate("providerId");

    const mapped = favorites.map((fav) => {
      const provider = fav.providerId || {};
      return {
        id: fav._id,
        providerId: provider._id,
        providers: {
          image: provider.profileImage || "/default-profile.png",
          service: provider.services?.[0] || provider.category || "Service Provider",
          location: provider.location || "Unknown",
          price: provider.pricing?.amount || 0,
          fullName: provider.name,
          description: provider.description,
          phone: provider.phone,
          email: provider.email,
          category: provider.category,
          subCategory: provider.subCategory,
          experience: provider.experience,
          availability: provider.availability,
          pricing: provider.pricing,
          services: provider.services,
          status: provider.status,
        },
      };
    });

    return NextResponse.json(mapped, { status: 200 });
  } catch (error) {
    console.error("Favorites GET error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await dbConnect();
    const session = await getServerSession();
    if (!session?.user) return NextResponse.json({ success: false, message: "Not authenticated" }, { status: 401 });

    const { providerId } = await request.json();
    await Favorite.deleteOne({ userEmail: session.user.email, providerId });

    return NextResponse.json({ success: true, message: "Removed from favorites" });
  } catch (error) {
    console.error("Favorites DELETE error:", error);
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}
