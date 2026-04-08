import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAccessToken, verifyRefreshToken } from "@/app/lib/auth";
import { createWishlist } from "@/app/services/wishlist.service";
import { connectDB } from "@/app/lib/db";
import User from "@/app/models/user";
import Wishlist from "@/app/models/wishList";

async function authenticateUser() {
  await connectDB();
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  let decoded: any = null;

  if (accessToken) {
    try {
      decoded = verifyAccessToken(accessToken);
    } catch {
      decoded = null;
    }
  }

  if (!decoded && refreshToken) {
    try {
      const refreshDecoded: any = verifyRefreshToken(refreshToken);
      const user = await User.findById(refreshDecoded.userId).select("-password");

      if (!user || user.refreshToken !== refreshToken) {
        return null;
      }

      decoded = { userId: user._id };
      return decoded;
    } catch {
      return null;
    }
  }

  return decoded;
}

export async function GET() {
  try {
    const decoded = await authenticateUser();
    if (!decoded) {
      return NextResponse.json({ wishlist: [] }, { status: 401 });
    }

    const wishlist = await Wishlist.find({ userId: decoded.userId }).sort({ createdAt: -1 });
    return NextResponse.json({ wishlist });
  } catch (err: any) {
    return NextResponse.json({ wishlist: [], error: err.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const wish = await createWishlist(body);

    return NextResponse.json({ wish });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 400 }
    );
  }
}