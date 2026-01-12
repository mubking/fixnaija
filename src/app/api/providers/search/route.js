import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Provider from "@/models/Provider";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") || "";
  const location = searchParams.get("location") || "";
  const category = searchParams.get("category") || "";

  let filter = {
    status: "approved",
    $or: [
      { name: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } },
      { subCategory: { $regex: query, $options: "i" } },
      { services: { $regex: query, $options: "i" } },
    ],
  };

  if (location) {
    filter.$or.push(
      { location: { $regex: location, $options: "i" } },
      { city: { $regex: location, $options: "i" } },
      { state: { $regex: location, $options: "i" } }
    );
  }

  if (category) {
    filter.category = category;
  }

  const providers = await Provider.find(filter).lean();

  return NextResponse.json({ success: true, data: providers });
}
