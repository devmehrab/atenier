import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import StoreSettings from "@/models/StoreSettings";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectToDatabase();

    // 1. Prevent double charges
    const existingOrder = await Order.findOne({ trxId: body.trxId });
    if (existingOrder) {
      return NextResponse.json(
        { error: "An order with this Transaction ID already exists." },
        { status: 400 },
      );
    }

    // 2. Verify stock is available
    const settings = await StoreSettings.findOne();
    if (settings && settings.stockAmount < body.quantity) {
      return NextResponse.json(
        { error: "Insufficient stock available for this quantity." },
        { status: 400 },
      );
    }

    // 3. Create the order
    const newOrder = await Order.create(body);

    // 4. Safely decrement the inventory
    await StoreSettings.findOneAndUpdate(
      {},
      { $inc: { stockAmount: -body.quantity } },
    );

    return NextResponse.json(
      { message: "Order created successfully", orderId: newOrder.orderNumber },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Failed to create order:", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again." },
      { status: 500 },
    );
  }
}
