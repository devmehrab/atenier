import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import PreOrder from "@/models/PreOrder";

// GET: Fetch all pre-order waitlist leads
export async function GET() {
  try {
    await connectToDatabase();
    const preOrders = await PreOrder.find().sort({ createdAt: -1 });
    return NextResponse.json(preOrders, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch pre-orders:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// PATCH: Update pre-order status (Pending -> Notified -> Purchased)
export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();
    await connectToDatabase();

    const updatedPreOrder = await PreOrder.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );

    if (!updatedPreOrder) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json(updatedPreOrder, { status: 200 });
  } catch (error) {
    console.error("Failed to update pre-order:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
