import { NextResponse } from "next/server";
import { createBooking } from "@/app/services/booking.service";
import { connectDB } from "@/app/lib/db";


export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const booking = await createBooking(body);

    return NextResponse.json({ booking });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 400 }
    );
  }
}