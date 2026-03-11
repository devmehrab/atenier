import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import PreOrder from "@/models/PreOrder";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Basic backend validation
    if (!body.fullName || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      );
    }

    await connectToDatabase();

    // Create the lead
    const newPreOrder = await PreOrder.create(body);

    return NextResponse.json(
      {
        message: "Pre-order registered successfully",
        id: newPreOrder.orderNumber,
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Failed to register pre-order:", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again." },
      { status: 500 },
    );
  }
}
