import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import StoreSettings from "@/models/StoreSettings";

// GET: Fetch the current product settings
export async function GET() {
  try {
    await connectToDatabase();

    // Find the single settings document
    let settings = await StoreSettings.findOne().select(
      "-__v -_id -createdAt -updatedAt",
    );

    // If it doesn't exist yet (first time running), create it with defaults
    if (!settings) {
      settings = await StoreSettings.create({});
    }

    return NextResponse.json(settings, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST: Update the product settings
export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectToDatabase();

    // Use findOneAndUpdate with an empty filter {} to always target the single document.
    // upsert: true guarantees it creates one if it was somehow deleted.
    const updatedSettings = await StoreSettings.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
    });

    return NextResponse.json(updatedSettings, { status: 200 });
  } catch (error) {
    console.error("Failed to update settings:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
