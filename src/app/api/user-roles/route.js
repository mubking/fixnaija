import { dbConnect } from "@/lib/mongodb"; 
import UserRole from "@/models/UserRole"; 

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return new Response(JSON.stringify({ error: "Missing userId" }), { status: 400 });
  }

  try {
    await dbConnect();
    const roles = await UserRole.find({ user_id: userId }).lean();

    return new Response(JSON.stringify(roles), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to fetch roles" }), { status: 500 });
  }
}
