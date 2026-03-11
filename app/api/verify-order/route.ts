import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import PreOrder from "@/models/PreOrder";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "No ID provided" }, { status: 400 });
    }

    await connectToDatabase();

    // 1. Check if it's a standard paid order
    const standardOrder = await Order.findOne({ orderNumber: id });
    if (standardOrder) {
      return NextResponse.json(
        {
          fullName: standardOrder.fullName,
          isValid: true,
          isPreOrder: false,
          createdAt: standardOrder.createdAt,
        },
        { status: 200 },
      );
    }

    // 2. Check if it's a waitlist pre-order
    const preOrder = await PreOrder.findOne({ orderNumber: id });
    if (preOrder) {
      return NextResponse.json(
        {
          fullName: preOrder.fullName,
          isValid: true,
          isPreOrder: true,
          createdAt: preOrder.createdAt,
        },
        { status: 200 },
      );
    }

    // 3. If it's in neither collection, it's fake.
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  } catch (error) {
    console.error("Verification failed:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
