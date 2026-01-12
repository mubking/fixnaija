

import { NextResponse } from 'next/server';

import { dbConnect } from "@/lib/mongodb";
import Provider from "@/models/Provider";



export async function GET() {
  await dbConnect();

  try {
    const totalProviders = await Provider.countDocuments();
    const pendingProviders = await Provider.countDocuments({ status: 'pending' });
    const approvedProviders = await Provider.countDocuments({ status: 'approved' });
    const rejectedProviders = await Provider.countDocuments({ status: 'rejected' });

    // Get recent applications (last 10)
    const recentApplications = await Provider.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('name email category location status createdAt profileImage');

    return NextResponse.json({
      success: true,
      data: {
        totalProviders,
        pendingProviders,
        approvedProviders,
        rejectedProviders,
        totalBookings: 0, // You can implement this later
        recentApplications
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}