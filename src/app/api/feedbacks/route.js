import connect from "@/lib/mongoose";
import Feedback from "@/models/Feedback";
import { revalidatePath } from "next/cache";

export async function GET(request) {
  try {
    await connect();
    const feedbacks = await Feedback.find({}).lean();
    return Response.json({ status: 200, feedbacks });
  } catch (error) {
    console.error(error);
    return Response.json({
      status: error.status || 500,
      message: error.message || "Internal Server Error",
    });
  }
}

export async function POST(request) {
  try {
    await connect();
    const data = await request.json();
    const feedback = await Feedback.create(data);
    revalidatePath("/feedbacks");
    return Response.json({ status: 201, feedback });
  } catch (error) {
    console.error(error);
    return Response.json({
      status: error.status || 500,
      message: error.message || "Internal Server Error",
    });
  }
}
