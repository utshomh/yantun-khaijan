import connect from "@/lib/mongoose";
import Feedback from "@/models/Feedback";
import { revalidatePath } from "next/cache";

export async function PATCH(request, { params }) {
  try {
    await connect();
    const { id } = await params;
    const data = await request.json();
    const feedback = await Feedback.findByIdAndUpdate(id, data);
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
