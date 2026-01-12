import { dbConnect } from "@/lib/mongodb"; 
// import Service from "@/models/Service";
import Provider from "../../../models/Provider";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();

  try {
    const services = await Service.find({});

    // Update provider counts
    const servicesWithCounts = await Promise.all(
      services.map(async (service) => {
        const count = await Provider.countDocuments({
          category: service.name,
          status: "approved",
        });
        return {
          ...service.toObject(),
          providerCount: count,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: servicesWithCounts,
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
