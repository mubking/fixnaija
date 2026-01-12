import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import Provider from "@/models/Provider";
import { getServerSession } from "next-auth";

/* =========================
   GET — Fetch user bookings
   ========================= */
export async function GET() {
  try {
    await dbConnect();

    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    const bookings = await Booking.find({
      customerEmail: session.user.email,
    })
      .populate("providerId")
      .lean();

    const mapped = bookings.map((b) => {
      const provider = b.providerId || {};
      return {
        id: b._id,
        status: b.status,
        service_description: b.description,
        serviceDate: b.serviceDate,
        serviceTime: b.serviceTime,
        providers: {
          image: provider.profileImage || "/default-profile.png",
          service:
            provider.services?.[0] ||
            provider.category ||
            "Service Provider",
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
    console.error("Bookings GET error:", error);
    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}

/* =========================
   POST — Create booking
   ========================= */
export async function POST(req) {
  try {
    await dbConnect();

    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();

    const {
      providerId,
      providerName,
      providerCategory,
      serviceType,
      serviceDate,
      serviceTime,
      description,
      address,
      urgency,
      estimatedCost,
      customerName,
      customerEmail,
      customerPhone,
    } = body;

    if (!providerId || !serviceType || !serviceDate || !serviceTime || !address) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const provider = await Provider.findById(providerId);
    if (!provider) {
      return NextResponse.json(
        { success: false, message: "Provider not found" },
        { status: 404 }
      );
    }

    const booking = await Booking.create({
      providerId,
      providerName,
      providerCategory,
      userId: session.user.id,
      customerName,
      customerEmail,
      customerPhone,
      serviceType,
      serviceDate,
      serviceTime,
      description,
      address,
      urgency: urgency || "normal",
      estimatedCost: estimatedCost || 0,
      status: "pending", // IMPORTANT
    });

    return NextResponse.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Bookings POST error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
