import { dbConnect } from "@/lib/mongodb"; 
import Provider from "../../../models/Provider";
import { NextResponse } from "next/server";

export async function GET(request) {
  await dbConnect();

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const location = searchParams.get("location");
    const search = searchParams.get("search");

    let query = { status: "approved" }; // Only show approved providers

    if (category) query.category = category;
    if (location) query.location = { $regex: location, $options: "i" };
    if (search) query.name = { $regex: search, $options: "i" };

    const providers = await Provider.find(query).select("-idDocument -status");

    return NextResponse.json({
      success: true,
      data: providers,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
